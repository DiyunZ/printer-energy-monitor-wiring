# Development

The website and everything that generates it live in this `docs/` folder, which GitHub Pages serves as the site root. Run commands from `docs/`. The checked-in site can be served with Python alone; Node dependencies are only needed to regenerate documents or run browser checks.

## File map

| Location | Purpose |
|---|---|
| `procurement.json` | Materials, ownership, delivery (`delivered`), prices, photos and purchase links |
| `purchasing.rows[].request` in `procurement.json` | Exact retailer Description/title, ordering identifier, matched listing photo and verification date |
| `tools/purchase_request.cjs`, `purchase-request.js`, `purchase-request.css` | Shared purchase-form mapping, generated page and clipboard interaction |
| `tools/export_purchase_request.mjs`, `downloads/purchase-request.xlsx` | Excel generator and its two-vendor download |
| `layout_dimensions.json` | Shared dimensions, placement and provenance |
| `installation_review.json` | Review evidence and outstanding hardware checks |
| `build_routes.py`, `draw_external.py`, `page_template.html` | Generate the main page, circuit drawings, `routes.json` and `validation.json` |
| `.js` / `.css` files in `docs/` | Website interactions, 3D geometry and styling |
| `.md` files in `docs/` | Engineering documents; BOM, audit and document index are generated |
| `tools/` | Document generators and verification scripts |
| `tools/cad/` | Parametric machining and drawing generators |
| `assets/`, `vendor/` | Model meshes, current material images and licensed Three.js modules |
| `fabrication/` | Published STEP, STL, DXF, SVG and PDF downloads |

HTML files and generated artifacts in `docs/` are committed because GitHub Pages serves them directly. Edit their source files and regenerate them. Keep existing page and download URLs working.

## Setup and rebuild

Verified Node dependencies: Node 24, `marked` 17.0.5 and Playwright 1.62.1.

```sh
npm install --no-save --package-lock=false marked@17.0.5 playwright@1.62.1
npx playwright install chromium
python3 build_routes.py
node tools/render_documents.cjs
```

`render_documents.cjs` regenerates `Procurement_BOM.md`, `Installation_Audit.md`, `Build_Documents.md`, `purchase-request.html` and all supporting HTML pages. Other engineering Markdown files are maintained directly.

For the Excel download, use the bundled `@oai/artifact-tool` runtime located by `load_workspace_dependencies`. Create a temporary `node_modules` symlink to that runtime, set `ARTIFACT_WORKDIR` to the temporary directory and run `node tools/export_purchase_request.mjs` using the bundled Node executable. `REQUEST_OUTPUT` optionally sets the artifact output directory. The generator checks calculations and source strings, renders both worksheets for inspection, exports one workbook and copies it to `downloads/purchase-request.xlsx`. Rebuild the workbook and HTML together after changing order fields or prices. `python3 tools/check_purchase_workbook.py` checks the saved export against current procurement data.

Copy DigiKey's **Description**, not Detailed Description, and Home Depot's visible product title without rewording. Record the seller order number separately from the manufacturer/model. Preserve fractional-cent price tiers. Packs and rolls map to the school unit `each`; by-the-foot purchases map to `feet`. Keep the consumable classification unresolved until the professor confirms it. Retailer minimums affect ordered quantities, not installation cutting allowances. Do not use a new description-check date to relabel an old stock snapshot as current.

## Checks

```sh
python3 -m unittest -v test_routes.py test_material_locations.py
node --test tools/test_installation.mjs tools/test_cable_supports.mjs tools/test_purchase_request.mjs
python3 -m http.server 8770
```

With the server running, use a second terminal:

```sh
export CHECK_URL=http://127.0.0.1:8770/
export QA_OUTPUT=../outputs/website-checks
node tools/verify_site.cjs
```

Run focused browser checks when their features change:

| Script | Coverage |
|---|---|
| `tools/verify_material_locator.cjs` | Material links, mesh ownership, locations and navigation |
| `tools/verify_delivered_status.cjs` | Delivered materials from `procurement.json` show as delivered on the main page, BOM and audit |
| `tools/verify_wiring.cjs` | Circuit labels, endpoints, pan, zoom and fullscreen |
| `tools/verify_usb_service.cjs` | Closed-lid USB export workflow and connector links |
| `tools/verify_cable_geometry.cjs` | Supports, cable separation, CT passage and cord breakouts |

After geometry changes, `node tools/audit_installation.mjs` refreshes `installation_checks.json`. On the local server, `EXPORT_AUDIT=1` with `verify_site.cjs` or `verify_cable_geometry.cjs` refreshes the corresponding cable report; `EXPORT_DRAWINGS=1` with `verify_site.cjs` refreshes the two PNG drawings. Rerun `render_documents.cjs` after updating audit data. Review generated diffs before committing.

## CAD regeneration

Use Python 3.12 with `build123d==0.11.1`, `ezdxf` and `matplotlib` in a separate environment. Obtain the factory STEP linked on the [BUD NBF-32226 page](https://www.budind.com/product/nema-ip-rated-boxes/nbf-series-fiberglass-enclosure/nbf-32226/). The original vendor file is also saved at `fabrication/bud-nbf32226-reference.step`; its internal filename is hbnbf32026.step. Preserve its hash and original scale.

```sh
python tools/cad/enclosure_model.py --source-step /path/to/NBF-32226.step
python tools/cad/draw_fabrication.py
```

The generator writes the machined solids, assembly meshes (including the flat Q0 bridge, two catalog-dimensioned posts and Phoenix factory model), exact clearance checks and `fabrication/cad-manifest.json` with source/generator/output hashes.

The two end stops use `fabrication/altech-ca802-reference.step` at original scale. OpenCascade reads its CompSolid through `STEPControl_Reader`; the original topology is not valid, so the mesh is visual only and excluded from exact-solid fit checks. The rail seat remains provisional. Do not silently heal or scale vendor geometry to force a pass.

The separate support source is `tools/cad/q0_mount_model.py`, reading `layout_dimensions.json:q0Mount`. With the installed lab-hardware-cad skill, export and independently check its STEP as follows (the skill path can be changed for another workstation):

```sh
python ~/.codex/skills/lab-hardware-cad/scripts/gen.py tools/cad/q0_mount_model.py --outdir fabrication
python ~/.codex/skills/lab-hardware-cad/scripts/check.py geometry fabrication/q0_mount.step --model tools/cad/q0_mount_model.py
```

The sixth drawing and flat DXF are regenerated by `draw_fabrication.py`. The flat bridge needs only cutting and drilling; no bend radius or K-factor is used. Measure actual sheet and washer thicknesses and dry-fit the post/screw stack before machining.

Inspect regenerated CAD and drawings before publication. Software checks do not replace the receiving, fit and electrical checks in the [installation audit](../Installation_Audit.md).

Phoenix factory STEP is preserved at `fabrication/phoenix-2907571-reference.step`; the original vendor SHA256 is recorded in the manifests. Q0 is transformed without scaling into the wall frame. Terminal channels in `layout_dimensions.json` bound the cable-screen exception; independent 3.4 mm wire gauges check the actual manufacturer cavities. Clearance booleans use non-destructive OpenCascade common operations to avoid cleanup artifacts in vendor topology.
