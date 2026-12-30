<p align="center"><img src="assets/readme-banner.png" alt="High-Resolution Map Generator" width="840"></p>

This is a web-based tool for generating and exporting 100x100 map tiles from high-resolution map providers, designed for RC pilots and hobbyists using **b14ckyy ETHOS Mapping Widget**, **OmniDeck** or **Yaapu mapping widgets** on their radios. It also supports generating **Terrain** elevation data files for INAV flight controllers (**.TER**, the default) or ArduPilot (**.DAT**), from either **Mapterhorn** (default) or **NASA SRTM** elevation data. A **Custom Tile Export** delivers full-resolution 256x256 tiles as a ZIP, for use in other map software. It enables quick, straightforward operation by selection of a flying area and direct download of compatible map tiles or terrain files to your SD card or as a ZIP file for later transfer.

⚠️ **You can use the tool online without downloading** by visiting: [https://martinovem.github.io/High-Resolution-Map-Generator/](https://martinovem.github.io/High-Resolution-Map-Generator/)

<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/fe00dd94-3e69-469e-9afa-52c2fe8a25a2" />


---

### Supported Map Providers and Types

- **Providers:**
  - OSM (OpenStreetMap, standard map, non high-res)
  - ESRI (High-Res Satellite and Street)
  - Google (High-Res Satellite, Street, Hybrid)
  - MapTiler (High-Res Satellite, Street, Hybrid, Outdoor, Topo, Winter — needs a free API key, entered once)
  - Official Aerial (free government aerial photos for 82 countries, regions and cities — see **Official Aerial photos** below)

- **Map Types:**
  - Street
  - Satellite
  - Hybrid (Satellite + Labels, where available)
  - Outdoor, Topo, Winter (MapTiler only)
  - Official Aerial: choose a **Source** (the country or region) instead of a map type

---

### Key Features

- **Web-based, No Installation:** Download and open the HTML file in your browser.
- **Area Selection:** Draw one or more rectangles on the map to select your areas of interest. Each area has its own provider, map type and zoom range, and the areas are downloaded one after another. The ⧉ button copies an area, for a second map type of the same place. Each area can be skipped. Without a linked SD card, the completed areas are saved as a single ZIP when the queue ends; Cancel stops the queue and saves no ZIP (tiles already written to a linked SD card stay there). Terrain has its own single area.
- **Editing Tools:** Edit or clear your areas easily.
- **Measurement Tool:** Click "📏 Measure", then click the map to add numbered points. Every segment shows its length; once there are two or more segments, the last one also shows the total (Σ). Drag a point to move it. Right-click a point to remove it, right-click the map to clear all points, and right-click again (or press Esc) to turn the ruler off. Distances follow the area unit selected at the top left (km² or ha → km/m, mi² or acre → mi/ft).
- **Full Screen Mode:** Expand the map for easier area selection.
- **Mobile Device Compatibility:** Responsive design for phones and tablets. Desktop version auto-hides left-sided panel in monitors smaller than 13".
- **Settings Memory:** Option to remember your settings for future sessions.
- **Restore Defaults:** Quickly reset the general settings to defaults. Each drawn area keeps its own provider, map type and zoom.
- **Install as an app:** In Chrome or Edge (computer or Android), the "📱 Install as app" button at the bottom of the sidebar adds the tool to your desktop or home screen; on iPhone and iPad use Safari's "Share" → "Add to Home Screen". The app always opens the current online version — there is nothing to update.
- **Zoom Adjustment:** Set minimum and maximum zoom levels for tile export. Range 1-20.
- **Search Box:** Find your flying field or any location by name.
- **Geolocation:** Center the map on your current location (browser permission required, session limited to 10 seconds for security).
- **Output Targets:**
	- **[b14ckyy ETHOS Mapping Widget](https://github.com/b14ckyy/ETHOSMappingWidget-Revisited):**
	 - Output format: JPEG 70% quality
	 - Output path: `/bitmaps/ethosmaps/maps/{Provider}/{MapType}/{Zoom}/{X or Y}/{Y or X}.jpg`
	- **[OmniDeck](https://github.com/erwinquilloy/OmniDeck)** (ETHOS and EdgeTX telemetry widget; same tile layout as b14ckyy):
	 - Output format: JPEG 70% quality
	 - Output path, **OmniDeck - ETHOS:** `/bitmaps/ethosmaps/maps/{Provider}/{MapType}/{Zoom}/{X or Y}/{Y or X}.jpg`
	 - Output path, **OmniDeck - EdgeTX:** `/IMAGES/ethosmaps/maps/{Provider}/{MapType}/{Zoom}/{X or Y}/{Y or X}.jpg` (the ZIP starts with `IMAGES/`)
	 - ESRI tiles are stored `{Y}/{X}`, all other providers `{X}/{Y}`, as for b14ckyy.
	- **[Yaapu - ETHOS](https://github.com/yaapu/EthosMappingWidget/tree/main):**
	 - Output format: JPEG
	 - Output path: `/bitmaps/yaapu/maps/{GoogleMapType}/{Zoom}/{Y}/s_{X}.jpg`
	- **[Yaapu - EdgeTX](https://github.com/yaapu/HorusMappingWidget):**
	 - Output format: JPEG
	 - Output path: `/IMAGES/yaapu/maps/{GoogleMapType}/{Zoom}/{Y}/s_{X}.jpg`
	 - **Note:** For both Yaapu sub-targets, regardless of the selected provider (including ESRI or OSM), the output folder will always use the "Google" naming convention (`GoogleMap`, `GoogleSatelliteMap`, or `GoogleHybridMap`). This is required for compatibility with the Yaapu widget. For example, if you select ESRI as the provider and Satellite as the map type, the output will still be placed in `.../GoogleSatelliteMap/...` even though the tiles are from ESRI. This applies equally to Yaapu - ETHOS (`/bitmaps/yaapu/maps/...`) and Yaapu - EdgeTX (`/IMAGES/yaapu/maps/...`).
	- **[Terrain](https://github.com/iNavFlight/inav/blob/maintenance-10.x/docs/Terrain.md):** `.TER` (INAV Terrain, default) or `.DAT` (ArduPilot) elevation files for the flight controller SD card — see the dedicated **Terrain** section below.
	- **Custom Tile Export (256x256, ZIP):** full-resolution tiles in your own folder layout, not tied to any widget — see the dedicated **Custom Tile Export** section below.
	 - Output format: JPEG 80% quality or PNG
	 - Output path (inside the ZIP): `/{Export Folder}/{Zoom}/{X}/{Y}.jpg` (or `.png`) by default; `{Zoom}/{Y}/{X}` or a custom pattern can be selected
- **Direct SD Card Sync:** If your browser supports the File System Access API (Chrome; Edge), write tiles directly to your SD card.
- **ZIP Download Fallback:** If SD card access is not available, the tool will offer a ZIP download for manual transfer.

---

## Custom Tile Export

Export your areas as full-resolution **256x256** tiles in a folder layout of your choice, for example for other map software. Each area's provider, map type and zoom range work exactly as for the widget targets, and multi-layer maps such as ESRI Hybrid are still merged into one tile. The export is always delivered as a ZIP download.

| Option | Values |
|---|---|
| **Export Folder (inside ZIP)** | Root folder of the tiles. Default `{provider}_{type}` (e.g. `ESRI_Hybrid`); sub-folders with `/` are allowed |
| **Tile Path Order** | `Z / X / Y` (OSM standard, default) · `Z / Y / X` (ESRI order) · `Custom pattern` |
| **Custom Tile Path Pattern** | Free pattern with `{z}`, `{x}`, `{y}` (all three required) and optional `{provider}`, `{type}`, e.g. `{z}/{y}/s_{x}` |
| **Image Format** | JPEG 80% (default) or PNG (lossless, several times larger) |

- Every provider is written in the selected order — ESRI's native `Z/Y/X` tile order is converted like all others.
- Resulting path: `{Export Folder}/{Tile Path}.jpg` or `.png`, e.g. `ESRI_Hybrid/14/8580/5736.jpg`. The ZIP is named `{Project Name}_Custom-256.zip`.
- All tiles are kept in memory until the ZIP is written. The tool warns before very large exports — reduce the area or the max zoom if the browser runs out of memory.
- Please respect the map providers' terms of use — see **Terms of use and responsibility** below.

---

## Official Aerial photos

Free aerial photos from government mapping agencies, often sharper than the satellite maps. Choose **Official Aerial (government photos)** as the provider, then a **Source**:

| Continent | Source | Best resolution | Max zoom | Licence / credit |
|---|---|---|---|---|
| Europe | Austria (basemap.at) | 15 cm | 20 | CC BY 4.0 |
| Europe | Belgium – Flanders | 15 cm | 20 | Flemish free open data licence (Vlaamse Open Data Licentie) |
| Europe | Belgium – Wallonia | 25 cm | 20 | SPW viewing-service conditions ¹ |
| Europe | Czechia (ČÚZK) | 20 cm | 20 | ČÚZK open data |
| Europe | Estonia | 25 cm | 18 | Estonian Land Board open data licence ¹ |
| Europe | Finland – Espoo | 10 cm | 20 | CC BY 4.0 |
| Europe | Finland – Helsinki | 5 cm | 20 | CC BY 4.0 |
| Europe | Finland – Jyväskylä | 15 cm | 20 | CC BY 4.0 |
| Europe | Finland – Turku | 10 cm | 20 | CC BY 4.0 |
| Europe | Finland – Vantaa | 15 cm | 20 | CC BY 4.0 |
| Europe | France (IGN) | 20 cm | 19 | Licence Ouverte 2.0 |
| Europe | France – Hauts-de-France | 5 cm | 20 | Licence Ouverte 2.0 |
| Europe | France – Lyon Métropole | 5 cm | 20 | Licence Ouverte 2.0 |
| Europe | France – PCRS 5 cm (4 departments) | 5 cm | 20 | Licence Ouverte (per producer) ¹ |
| Europe | France – Rennes Métropole | 5 cm | 20 | Licence Ouverte |
| Europe | Germany – Bavaria | 20 cm | 20 | CC BY 4.0 |
| Europe | Germany – Berlin | 20 cm | 20 | dl-de/zero-2-0 |
| Europe | Germany – Brandenburg | 20 cm | 20 | dl-de/by-2-0 |
| Europe | Germany – Bremen | 10 cm | 20 | CC BY 4.0 |
| Europe | Germany – Hamburg | 20 cm | 20 | dl-de/by-2-0 |
| Europe | Germany – Hesse | 20 cm | 20 | Free use (Hessian law, HVGG) |
| Europe | Germany – Lower Saxony | 20 cm | 20 | CC BY 4.0 |
| Europe | Germany – NRW | 10 cm | 20 | dl-de/zero-2-0 |
| Europe | Germany – Rhineland-Palatinate | 20 cm | 20 | dl-de/by-2-0 |
| Europe | Germany – Saarland | 20 cm | 20 | dl-de/by-2-0 |
| Europe | Germany – Saxony | 20 cm | 20 | dl-de/by-2-0 |
| Europe | Germany – Thuringia | 20 cm | 20 (from 9) | CC BY 4.0 |
| Europe | Italy – AGEA 2022 (6 regions) | 20 cm | 18 | CC BY 4.0 ¹ |
| Europe | Italy – AGEA 2023 (7 regions) | 20 cm | 18 | CC BY 4.0 ¹ |
| Europe | Italy – AGEA 2024 (7 regions) | 20 cm | 18 | CC BY 4.0 ¹ |
| Europe | Italy – Aosta Valley | 20 cm | 20 | CC BY 4.0 |
| Europe | Italy – Apulia | 20 cm | 20 | not stated ¹ |
| Europe | Italy – Emilia-Romagna | 20 cm | 20 | not stated ¹ |
| Europe | Italy – Sicily | 20 cm | 20 | not stated for this service ¹ |
| Europe | Italy – South Tyrol | 20 cm | 20 | CC BY 4.0 |
| Europe | Moldova | 20 cm | 20 | not stated ¹ |
| Europe | Netherlands | 8 cm | 20 | CC BY 4.0 ¹ |
| Europe | Portugal (DGT) | 25 cm | 20 (from 14) | CC BY 4.0 |
| Europe | Slovakia | 20 cm | 20 | CC BY 4.0 |
| Europe | Spain (IGN PNOA) | 25 cm | 20 | CC BY 4.0 |
| Europe | Spain – Barcelona (ICGC) | 10 cm | 20 | CC BY 4.0 |
| Europe | Sweden – Gothenburg | 25 cm | 20 | CC0 1.0 |
| Europe | Switzerland | 10 cm | 20 | Swiss OGD (free use with source), geoservices under fair use ¹ |
| North America | Canada – Coquitlam | 7.5 cm | 20 | Open Government Licence – Coquitlam ¹ |
| North America | Canada – Delta | 10 cm | 20 | Open Government Licence – Delta ¹ |
| North America | Canada – Maple Ridge | 7.5 cm | 20 | Not confirmed ¹ |
| North America | Canada – Ontario | 16 cm | 19 | Open Government Licence – Ontario |
| North America | Canada – Quebec | 20 cm | 20 | CC BY 4.0 |
| North America | Canada – Saskatchewan | 40 cm | 20 | SGIC terms ¹ |
| North America | USA – Connecticut | 7.5 cm | 20 | Not stated ¹ |
| North America | USA – Delaware | 15 cm | 20 | No use constraints |
| North America | USA – Kansas | 30 cm | 20 | Not stated ¹ |
| North America | USA – Maine | 7.5 cm | 20 | Not stated ¹ |
| North America | USA – Maryland | 15 cm | 20 | MD iMAP terms (free distribution) |
| North America | USA – Massachusetts | 15 cm | 20 | MassGIS, public use |
| North America | USA – Minnesota | 15 cm | 20 | Not stated ¹ |
| North America | USA – Missouri | 15 cm | 20 | Not stated ¹ |
| North America | USA – New Hampshire | 15 cm | 20 | Not stated ¹ |
| North America | USA – New Jersey | 30 cm | 20 | Not stated (acknowledgement appreciated) ¹ |
| North America | USA – New York | 15 cm | 20 | Public download, "as is" disclaimer only ¹ |
| North America | USA – North Carolina | 15 cm | 20 | NC OneMap, free use |
| North America | USA – Ohio | 15 cm | 20 | Public domain (secondary source) ¹ |
| North America | USA – Oregon | 30 cm | 20 | No use constraints |
| North America | USA – Pennsylvania | 30 cm | 20 | Not stated ¹ |
| North America | USA – Philadelphia | 2.5 cm | 20 | City of Philadelphia License ¹ |
| North America | USA – Rhode Island | 7.5 cm | 20 | Not stated ¹ |
| North America | USA – San Francisco | 8 cm | 20 (from 10) | PDDL (DataSF general terms) ¹ |
| North America | USA – Vermont | 15 cm | 19 | Unrestricted public use |
| North America | USA – Virginia | 15 cm | 19 | VGIN data usage terms ¹ |
| North America | USA – Washington DC | 8 cm | 20 | CC BY 4.0 |
| North America | USA – whole country (NAIP) | 60 cm | 18 | Public domain (USDA / USGS) |
| North America | USA – Wisconsin | 7.5 cm | 20 | Not stated ¹ |
| South America | Brazil – Rio de Janeiro | 15 cm | 20 | CC BY 4.0 |
| South America | Brazil – São Paulo | 10 cm | 20 | Not stated ¹ |
| South America | Uruguay | 32 cm | 20 | Fees NONE, access constraints NONE |
| Asia | Hong Kong | 25 cm | 20 | LandsD Map API terms / CSDI terms of use ¹ |
| Asia | Japan (GSI) | 50 cm | 18 | GSI terms, attribution |
| Africa | South Africa – Cape Town | 8 cm | 20 | City open data ¹ |
| Australia | Australia – ACT (Canberra) | 7.5 cm | 20 | CC BY 4.0 |
| Australia | Australia – New South Wales | 10 cm | 20 | Portal terms; CC BY variants in catalogues ¹ |
| Australia | Australia – Queensland | 10 cm | 20 | CC BY-NC |
| Australia | Australia – Tasmania | 15 cm | 19 | CC BY-NC-ND 3.0 AU ¹ |

¹ Free to view and download, but no clear open licence was found, or the provider sets conditions for heavy use (for example: use its bulk download service instead, or no commercial re-distribution). Keep areas small and check its terms (links below under **Terms of use and responsibility**).

- Photo quality differs from place to place: in some areas an official source is sharper or newer than Esri, Google or MapTiler, in others it is the other way round. Compare them on the map before you download.
- Some sources have photos only from a certain zoom level, or only up to zoom 18 or 19. The panel under the source list says so, and **Go to …** opens the map at a zoom where the photos show.
- At the highest zoom levels some sources only enlarge their sharpest photo, with no extra detail. The table shows the highest zoom each server answers. Radio tiles are smaller (100 px) than the source's tiles (256 px), so the first enlarged level still looks sharper on the radio.
- On the map the photos lie on top of Esri satellite, which is shown only for orientation. The source's coverage is outlined with a dashed line, and everything outside it is greyed out. The panel says whether the map's centre is inside the coverage, offers **Go to …**, and suggests another source that covers the place.
- Tiles outside the coverage are never downloaded, and tiles without a photo (white or empty) are not written. If the rectangle lies partly outside the coverage, the tool warns and skips those tiles; if it lies completely outside, the download is refused.
- Output: b14ckyy and OmniDeck → `bitmaps/ethosmaps/maps/OFFICIAL/Satellite/{z}/{x}/{y}.jpg` (OmniDeck EdgeTX: `IMAGES/ethosmaps/maps/...`). These two widgets do not read the `OFFICIAL` folder yet. Yaapu → the `GoogleSatelliteMap` folder (shared with the other satellite maps). Custom Tile Export → the export pattern with `OFFICIAL` and the source id. The radio widgets read zoom levels up to 20.
- Italy: the national AGEA photos come in three rows by survey year (up to zoom 18): 2022 = Tuscany, Liguria, Marche, Abruzzo, Sicily, Sardinia; 2023 = Trentino-South Tyrol, Friuli Venezia Giulia, Emilia-Romagna, Umbria, Lazio, Campania, Basilicata; 2024 = Aosta Valley, Piedmont, Lombardy, Veneto, Molise, Apulia, Calabria. Some regions also have their own sharper row (zoom 19).
- France – PCRS 5 cm: Morbihan, Ille-et-Vilaine, Deux-Sèvres and Vienne, where surveyed.
- Hamburg: only the 2026 photos are used. Other years of the same service include satellite images under a closed licence.
- Queensland: its aerial photos are openly licensed (CC BY-NC). Where no aerial photo exists, the service fills in with a 2017 Planet satellite mosaic, which is © Planet Labs, all rights reserved.
- Each source's credit is shown on the map and written to `MAP_TILES_NOTICE.txt`. Coverage outlines: made with Natural Earth (public domain), simplified and slightly widened.

---

## Terrain

Generate terrain elevation files on a 1 arc-second (~30 m) grid. The files go on the flight controller's SD card and enable terrain altitude reference in the OSD and for terrain-following. Two output formats and two elevation sources are selectable.

**Output format**

| Format | For | Notes |
|---|---|---|
| **`.TER` (INAV Terrain)** — default | INAV (10+) | 28×32 heights packed as 10-bit offsets in 2 m steps above a per-block base |
| `.DAT` (ArduPilot, 30m) | ArduPilot | 28×32 int16 heights; the ArduPilot-compatible format. Goes in the `APM/TERRAIN` folder of the SD card; set `TERRAIN_SPACING = 30` in ArduPilot (its default is 100) |

**Elevation source**

| Source | Coverage | Notes |
|---|---|---|
| **Mapterhorn** (default) | global up to 85°N/S | [Mapterhorn](https://mapterhorn.com/) — Copernicus GLO-30 + ~150 national models, more accurate on bare earth; if its tile server does not answer, the same data is read from its [Source Cooperative](https://source.coop/mapterhorn/mapterhorn) mirror |
| NASA / Mapzen SRTM1 | real SRTM 60°N – 56°S; coarse fill data beyond (errors of tens to hundreds of metres) | Mapzen/Tilezen terrain tiles ([NASA SRTM](https://www.usgs.gov/centers/eros/science/usgs-eros-archive-digital-elevation-shuttle-radar-topography-mission-srtm-1), GMTED2010, ETOPO1) |

**Details**

| Detail | Value |
|---|---|
| **Output format** | `.TER` (INAV Terrain, default) or `.DAT` (ArduPilot) — selectable in the tool |
| **Data source** | Mapterhorn (default) or NASA / Mapzen SRTM1 — selectable in the tool |
| **Resolution** | 1 arc-second (~30 m) grid — real 30 m data from Mapterhorn, and from SRTM only between 60°N and 56°S |
| **Output** | One file per 1°×1° grid square (~111 km), e.g. `N42E023.TER` |
| **Output location** | `.TER`: FC SD card root (e.g. `G:\N42E023.TER`); `.DAT`: the `APM\TERRAIN` folder (e.g. `G:\APM\TERRAIN\N42E023.DAT`) |
| **File size** | ~30 MB per tile |
| **Format** | 2048-byte blocks with CRC-16/XMODEM checksums; `.TER` packs 28×32 heights as 10-bit offsets in 2 m steps above a per-block base, `.DAT` stores 28×32 int16 heights |
| **Ocean depths** | clamped to 0 m |

### Terrain elevation accuracy

The elevation sources were validated against **ICESat-2** — NASA's satellite laser altimeter (~10–15 cm accurate), the reference the scientific literature uses. Sampled at the ICESat-2 bare-earth laser points over test regions in Bulgaria, the sources rank by mean absolute error:

- **Mapterhorn** (default) — **~1.1 m**
- **Copernicus GLO-30** — **~1.1 m** (on par with Mapterhorn; used by native tools such as the INAV Configurator, not available to this browser tool)
- **SRTM / Mapzen** — **~2.0 m**
- **JAXA / ALOS** (the ArduPilot terrain server's source) — **~3.0 m**

So **Mapterhorn is roughly twice as accurate as SRTM** on bare ground and is the most accurate source this tool can use. Differences are small in absolute terms (1–3 m); all sources are usable for terrain-following clearance, but Mapterhorn (default) is the best available. Accuracy varies with terrain, vegetation and snow — these figures are for the tested mid-latitude regions, not a global guarantee.

<img width="1920" height="720" alt="Terrain elevation accuracy vs NASA ICESat-2: Copernicus GLO-30 1.07 m, Mapterhorn 1.13 m, SRTM 2.01 m, JAXA ALOS 3.06 m" src="assets/terrain-accuracy.png" />


---

## How to Use

⚠️ **You can use the tool online without downloading** by visiting: [https://martinovem.github.io/High-Resolution-Map-Generator/](https://martinovem.github.io/High-Resolution-Map-Generator/)

1. **Download the Tool**
	- Go to the [GitHub repository](https://github.com/MartinovEm/High-Resolution-Map-Generator).
	- Click the green “Code” button and select “Download ZIP”.
	- Extract the ZIP and open `HighResMapDownloader.html` in your browser, or simple double-click.

2. **Link Your SD Card**
	- (Optional) Click "Link SD Card" (or "Link FC SD Card" for INAV Terrain) to connect your SD card for direct export. Not used by **Custom Tile Export**, which always downloads a ZIP.

3. **Select Output Target**
	- Choose the widget type based on the Lua script installed on your radio (**b14ckyy**, **OmniDeck** or **Yaapu**), select **Terrain** to generate elevation data for your flight controller, or select **Custom Tile Export** for full-resolution 256x256 tiles as a ZIP.

4. **Set Project Name**

5. **Set Provider and Map Type**
	- For b14ckyy, OmniDeck, Yaapu and Custom Tile Export targets, select the map provider and type.
	- If you choose **MapTiler**, paste your free MapTiler API key into the box that appears — you only need to enter it once. Get a free key at [maptiler.com](https://www.maptiler.com/).
	- For **Terrain**, use the **Provider** picker to choose the elevation source — **Mapterhorn** (default) or **Mapzen (NASA) SRTM** — and the **Output Format** picker to choose **.TER (INAV Terrain)** (default) or **.DAT (ArduPilot, 30m)**. The map is automatically set to OSM (map tiles are not exported — only elevation data).

6. **Set Zoom Levels**
	- Adjust the minimum and maximum zoom levels for the tiles exported. Range 1-20. The minimum cannot be higher than the maximum.
	- Not applicable for Terrain — files use a fixed ~30 m grid (SRTM has real 30 m data only between 60°N and 56°S).

7. **Find Your Flying Field**
	- Use the search box to locate your field, or pan/zoom manually. Optional zoom-lock feature.

8. **Select Area of Interest**
	- Draw a rectangle on the map to define the area for tile download. Draw more rectangles to queue several areas; click one (or its row under "Areas") to select it.
	- Right-mouse click on a rectangle deletes it. A right-click outside the rectangles disengages the drawing tool. In Terrain mode, which has a single rectangle, any right-click deletes it and a second right-click disengages the drawing tool. Hold the right (or middle) mouse button and drag to move the map, even while the drawing tool is active.

	<img width="1364" height="768" alt="image" src="https://github.com/user-attachments/assets/7e9fd1f6-2f49-4fc1-85fc-4c82db1c14c4" />

	<img width="2559" height="1599" alt="selecting area" src="https://github.com/user-attachments/assets/8e2cb2b4-f306-4cf1-ba78-02b79d0638e0" />






9. **Edit Area (Optional)**

10. **Sync or Download**
	 - **For b14ckyy / OmniDeck / Yaapu:** Click "Sync to SD Card" to export tiles. If SD card is not connected, a ZIP download will be offered.

	 <img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/4f859e99-b11d-4cb8-afb0-a8634ccf848f" />


	 <img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/0ffde6b7-4b6e-43f0-9975-ed1528dccd2a" />

	 - **For Custom Tile Export:** Set the export folder, tile path order and image format, then click "Export as ZIP" and confirm with "Download ZIP".

	 - **For Terrain:** Click "Sync to SD Card" to generate the terrain files in the selected **Output Format** (`.TER` or `.DAT`). The tool downloads elevation data from the selected source (Mapterhorn or SRTM), converts it, and writes each file directly to the flight controller SD card as soon as it is ready — `.TER` to the card root, `.DAT` to its `APM/TERRAIN` folder. If no SD card is linked, a ZIP file (`INAV_Terrain_Mapterhorn.zip` / `INAV_Terrain_SRTM.zip` for `.TER`, `ArduPilot_Terrain_Mapterhorn.zip` / `ArduPilot_Terrain_SRTM.zip` for `.DAT`) will be offered for download. For a large area (more than ~500 MB of files), Chrome and Edge first ask where to save the ZIP and write each file straight into it, so the size does not depend on the browser's memory (ZIP64 above 4 GB); other browsers build the ZIP in memory and warn about large areas. A 1°×1° grid overlay on the map shows which tiles will be generated. Each tile is approximately 30 MB.

	<img width="2559" height="1599" alt="generating_terrain_files" src="https://github.com/user-attachments/assets/966c4aa0-7492-43a9-99a2-2593e7df2ea1" />




11. **Transfer to Device**
	 - **b14ckyy / Yaapu - ETHOS:** If you downloaded a ZIP, extract it and copy the extracted folder `ethosmaps` (b14ckyy) or `yaapu` (Yaapu - ETHOS) into the `bitmaps/` folder of your radio's SD card.
	 - **Yaapu - EdgeTX:** The ZIP already contains the `IMAGES` folder (`IMAGES/yaapu/maps/...`). Extract it and copy that `IMAGES` folder to the root of your radio's SD card, where it merges with the existing `IMAGES` folder.
	 - **OmniDeck - ETHOS:** If you downloaded a ZIP, extract it and copy the extracted folder `ethosmaps` into the `bitmaps/` folder of your radio's SD card.
	 - **OmniDeck - EdgeTX:** The ZIP already contains the `IMAGES` folder (`IMAGES/ethosmaps/maps/...`). Extract it and copy that `IMAGES` folder to the root of your radio's SD card, where it merges with the existing `IMAGES` folder.
	 - **Terrain (INAV, `.TER`):** If you downloaded a ZIP, extract the terrain files and copy them to the root of the flight controller's SD card (e.g. `N42E023.TER`). Then enable terrain in the INAV CLI: `set terrain_enabled = ON`, `save`.
	 - **Terrain (ArduPilot, `.DAT`):** If you downloaded a ZIP, extract it and copy its `APM` folder to the root of the SD card, so the files end up in `APM/TERRAIN` (e.g. `APM/TERRAIN/N42E023.DAT`) — ArduPilot does not read terrain files from the card root. Then set the parameters `TERRAIN_ENABLE = 1` and `TERRAIN_SPACING = 30` (the files have a 30 m grid; with ArduPilot's default of 100 it ignores them and downloads its own data) and reboot the flight controller. If ArduPilot already downloaded files with the same names, replace them.
	 - The Mapterhorn ZIP also includes a `NOTICE.txt` with the required data attribution — keep it with the files if you redistribute them.

	 **SD Card Preparation (Terrain only):**
	 - Format the SD card using the official [SD Memory Card Formatter](https://www.sdcard.org/downloads/formatter/sd-memory-card-formatter-for-windows-download/) (max 4 GB partition recommended). This ensures correct alignment and a compatible file system. ArduPilot: formatting erases the `APM` folder (logs, scripts, parameters backups) — copy it off first.
	 - INAV only: before copying the terrain files, delete the `FREESPAC.E` file from the SD card root. INAV uses this file to track free space — without deleting it, the card may appear full. INAV will automatically recreate it on the next startup.
	 - Use an external SD card reader for copying — INAV MSC (Mass Storage Class) mode is very slow.
	 - Use only high-quality, branded SD cards. The terrain system is sensitive to read speed and reliability.

12. **Other Features**
	 - Measurement tool, full screen mode, remember settings, restore settings, lock zoom, Android mobile devices compatibility.

---

**Example of High-Res Map Generator loaded on mobile phone (screen 6.5")**

![Screenshot_2026-03-21-02-50-35-21_40deb401b9ffe8e1df2f1cc5ba480b12](https://github.com/user-attachments/assets/e57b34e9-6c41-43f3-bbb1-75b6f81024d0)

![Screenshot_2026-03-21-02-52-05-46_40deb401b9ffe8e1df2f1cc5ba480b12](https://github.com/user-attachments/assets/6d21b6a1-a9d8-47f3-b90b-34760d20a759)


---

## Notes

- **Geolocation:** The app can center the map on your current location, but for security reasons, browser geolocation permission is only requested for 10 seconds per session.
- **Yaapu Output Folders:** Even when using ESRI or OSM as the provider, the Yaapu output folders will always be named as if they are Google map types. This is required for Yaapu compatibility.
- **Terrain Source Warnings & Fallback:** With **SRTM**, beyond 60°N–56°S a warning says the server only has coarse fill data there; with **Mapterhorn**, a warning is shown beyond 85° latitude (no data there). Tiles Mapterhorn does not have are open sea and count as 0 m. If neither Mapterhorn nor its mirror answers during a generation, the tool asks before switching to SRTM — it never changes the source silently.
- **Terrain Elevation Cache:** Downloaded elevation grids are cached locally in the browser using IndexedDB (~25 MB per grid, up to ~500 MB), kept separate per source. Repeat generations for nearby or overlapping areas are fast — the data is reused without re-downloading. When the cache is full, the grids not used for the longest time make room; an area that needs more than the whole cache is not stored, and the saved grids stay. You can clear the cache from the sidebar.
- **Terrain Live Altitude:** With **Mapterhorn**, the ground elevation under your cursor is always available: hold the mouse still for a moment (~0.3 s) and it reads the small Mapterhorn tile there (the last few tiles are kept, so nearby points need no new request). Heights below sea level show as 0 m, as in the terrain files. With **SRTM**, enable the "Live Altitude" toggle after generating terrain files; it uses the locally cached elevation data — no additional server requests are made.

---

## Terms of use and responsibility

- Map tiles are downloaded **directly from the map provider to your own device and internet connection**. This website has no server of its own: it does not host, store or share any map tiles.
- You are responsible for following the terms of use of the provider you choose: [OpenStreetMap](https://operations.osmfoundation.org/policies/tiles/), [Esri](https://www.esri.com/en-us/legal/overview), [Google](https://www.google.com/intl/en/help/terms_maps/), [MapTiler](https://www.maptiler.com/terms/cloud/), and the licence of each official source (see **Official Aerial photos**). Most commercial providers restrict bulk downloading and storing of their tiles.
- Use the tool for personal, non-commercial purposes and keep areas small. Each time you open the site, the first download asks you to confirm this, and every tile ZIP includes a `MAP_TILES_NOTICE.txt` with the sources and links to their terms.
- Terms of the official sources: [Austria (basemap.at)](https://creativecommons.org/licenses/by/4.0/), [Belgium – Flanders](https://www.vlaanderen.be/digitaal-vlaanderen/onze-oplossingen/geografische-webdiensten/gebruiksrecht-en-privacyverklaring-geografische-webdiensten), [Belgium – Wallonia](https://geoportail.wallonie.be/files/documents/ConditionsSPW/LicServicesSPW.pdf), [Czechia (ČÚZK)](https://cuzk.gov.cz/Predpisy/Podminky-poskytovani-prostor-dat-a-sitovych-sluzeb/Podminky-poskytovani-prostorovych-dat-CUZK.aspx), [Estonia](https://geoportaal.maaamet.ee/opendata-licence), [Finland – Espoo](https://hri.fi/data/en_GB/dataset/espoon-ja-kauniaisten-ortoilmakuvat), [Finland – Helsinki](https://hri.fi/data/en_GB/dataset/helsingin-ortoilmakuvat), [Finland – Jyväskylä](https://www.avoindata.fi/data/en_GB/dataset/jyvaskylan-kaupungin-wms-palvelu), [Finland – Turku](https://avoindata.suomi.fi/data/en_GB/dataset/turun-ilmakuva-2022), [Finland – Vantaa](https://hri.fi/data/en_GB/dataset/vantaan-ortoilmakuvat), [France (IGN)](https://github.com/etalab/licence-ouverte/blob/master/LO.md), [France – Hauts-de-France](https://www.data.gouv.fr/datasets/pcrs-raster-regional-orthophoto-5-cm), [France – Lyon Métropole](https://www.data.gouv.fr/datasets/orthophotographie-2023-de-la-metropole-de-lyon), [France – PCRS 5 cm (4 departments)](https://cartes.gouv.fr/cgu), [France – Rennes Métropole](https://data.rennesmetropole.fr), [Germany – Bavaria](https://creativecommons.org/licenses/by/4.0/), [Germany – Berlin](https://www.govdata.de/dl-de/zero-2-0), [Germany – Brandenburg](https://www.govdata.de/dl-de/by-2-0), [Germany – Bremen](https://www.geo.bremen.de/sixcms/media.php/13/20240609_AGNB_LA_GeoInformation_HB_WWW.pdf), [Germany – Hamburg](https://www.govdata.de/dl-de/by-2-0), [Germany – Hesse](https://hvbg.hessen.de/open-data), [Germany – Lower Saxony](https://creativecommons.org/licenses/by/4.0/), [Germany – NRW](https://www.govdata.de/dl-de/zero-2-0), [Germany – Rhineland-Palatinate](https://www.govdata.de/dl-de/by-2-0), [Germany – Saarland](https://www.govdata.de/dl-de/by-2-0), [Germany – Saxony](https://www.govdata.de/dl-de/by-2-0), [Germany – Thuringia](https://creativecommons.org/licenses/by/4.0/), [Italy – AGEA 2022 (6 regions)](https://geoportale.agea.gov.it/legal-notes), [Italy – AGEA 2023 (7 regions)](https://geoportale.agea.gov.it/legal-notes), [Italy – AGEA 2024 (7 regions)](https://geoportale.agea.gov.it/legal-notes), [Italy – Aosta Valley](https://sct-outil.regione.vda.it/SCTProfessional/static/pdf/CC_BY_Ortofoto_2024.pdf), [Italy – Apulia](https://pugliacon.regione.puglia.it/web/sit-puglia-sit), [Italy – Emilia-Romagna](https://geoportale.regione.emilia-romagna.it/), [Italy – Sicily](https://www.sitr.regione.sicilia.it/), [Italy – South Tyrol](https://creativecommons.org/licenses/by/4.0/), [Moldova](https://geodata.gov.md), [Netherlands](https://data.overheid.nl/dataset/77581-luchtfoto-beeldmateriaal-2026-5cm---8cm-rgb-open-data), [Portugal (DGT)](https://creativecommons.org/licenses/by/4.0/), [Slovakia](https://www.skgeodesy.sk/geoportal-en/zbgis/orthophotomosaic), [Spain (IGN PNOA)](https://www.ign.es/resources/licencia/Condiciones_licenciaUso_IGN.pdf), [Spain – Barcelona (ICGC)](https://www.icgc.cat/condicions), [Sweden – Gothenburg](https://creativecommons.org/publicdomain/zero/1.0/), [Switzerland](https://www.geo.admin.ch/en/general-terms-of-use-fsdi), [Canada – Coquitlam](https://coquitlam.ca/894/Open-Government-Licence), [Canada – Delta](https://www.delta.ca/Open-Government-Licence), [Canada – Maple Ridge](https://mapleridge.ca/1993/Open-Government), [Canada – Ontario](https://www.ontario.ca/page/open-government-licence-ontario), [Canada – Quebec](https://www.donneesquebec.ca/licence/), [Canada – Saskatchewan](https://gis.saskatchewan.ca/imagery/rest/services/SGIC_Public_Orthophotos/ImageServer), [USA – Connecticut](https://cteco.uconn.edu/ctraster/rest/services/images/Ortho_2023_tiled/ImageServer), [USA – Delaware](https://imagery.firstmap.delaware.gov/imagery/rest/services/DE_Imagery/DE_Imagery_2024/ImageServer), [USA – Kansas](https://services.kgs.ku.edu/arcgis7/rest/services/IMAGERY_STATEWIDE/NG911_Imagery_2024/ImageServer), [USA – Maine](https://gis.maine.gov/image/rest/services/Regional/orthoRegional/ImageServer), [USA – Maryland](https://data.imap.maryland.gov/datasets/maryland::maryland-six-inch-imagery-image-service/about), [USA – Massachusetts](https://www.mass.gov/info-details/massgis-data-2023-aerial-imagery), [USA – Minnesota](https://gisdata.mn.gov/), [USA – Missouri](https://stateimagery.msdis.missouri.edu/arcgis/rest/services/Missouri_6inch_Statewide_2023_2024_Dynamic/ImageServer), [USA – New Hampshire](https://granit.unh.edu/), [USA – New Jersey](https://maps.nj.gov/arcgis/rest/services/Basemap/Orthos_Natural_2020_NJ_WM/MapServer), [USA – New York](https://gis.ny.gov/orthoimagery), [USA – North Carolina](https://www.nconemap.gov/pages/terms), [USA – Ohio](https://maps.ohio.gov/image/rest/services/osip_most_current_cache/MapServer), [USA – Oregon](https://imagery.oregonexplorer.info/arcgis/rest/services/OSIP_2024/OSIP_2024_WM/ImageServer), [USA – Pennsylvania](https://apps.pasda.psu.edu/arcgis/rest/services/PEMAImagery2021_2023/MapServer), [USA – Philadelphia](https://opendataphilly.org/datasets/aerial-photography/), [USA – Rhode Island](https://maps.edc.uri.edu/rigis/rest/services/IMG/RI_202603_RGB_3in_web/ImageServer), [USA – San Francisco](https://www.sf.gov/reports--april-2017--datasf-terms-use), [USA – Vermont](https://vcgi.vermont.gov/resources/frequently-asked-questions/imagery-program-faqs), [USA – Virginia](https://vgin.vdem.virginia.gov/pages/cl-vgin-data-usage), [USA – Washington DC](https://creativecommons.org/licenses/by/4.0/), [USA – whole country (NAIP)](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits), [USA – Wisconsin](https://dnrmaps.wi.gov/arcgis_image/rest/services/DW_Imagery/EN_Image_Basemap_Latest_Leaf_Off/ImageServer), [Brazil – Rio de Janeiro](https://pgeo3.rio.rj.gov.br/arcgis/rest/services/Imagens/Mosaico_2024/ImageServer/info/iteminfo), [Brazil – São Paulo](https://geosampa.prefeitura.sp.gov.br), [Uruguay](https://www.gub.uy/infraestructura-datos-espaciales/geoservicios-ide-uruguay), [Hong Kong](https://portal.csdi.gov.hk/csdi-webpage/doc/TNC?lang=en), [Japan (GSI)](https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html), [South Africa – Cape Town](https://resource.capetown.gov.za/documentcentre/Documents/Bylaws%20and%20policies/Open_Data_Policy.pdf), [Australia – ACT (Canberra)](https://creativecommons.org/licenses/by/4.0/), [Australia – New South Wales](https://maps.six.nsw.gov.au/js/sixmaps/app/coreTerms.html), [Australia – Queensland](https://creativecommons.org/licenses/by-nc/4.0/), [Australia – Tasmania](https://listdata.thelist.tas.gov.au/public/LISTWebServicesTermsConditions.pdf).

---

## Data sources & attribution

Map tiles are © their respective providers (OpenStreetMap, Esri, Google, MapTiler, and the government sources listed in **Official Aerial photos**). Terrain elevation
data is credited as follows:

- **Mapterhorn** — elevation from Copernicus GLO-30 and ~150 national models; the sources and their licences are listed at [mapterhorn.com/attribution](https://mapterhorn.com/attribution). Mapterhorn is a free service without guarantees; always verify terrain clearance before flight.
- The Mapterhorn terrain output is derived largely from Copernicus data:
  > produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved
  >
  > The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30
- **SRTM source:** Mapzen/Tilezen "Terrain Tiles" on AWS — NASA SRTM between 60°N and 56°S, coarse GMTED2010 / ETOPO1 fill data elsewhere. GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey; ETOPO1 courtesy of NOAA.

This project is not endorsed by or affiliated with Mapterhorn, Source Cooperative, Copernicus, ESA, or NASA.

---

## License

High-Resolution Map Generator is free software under the **GNU General Public License v3.0 or later** (GPL-3.0-or-later) — see [LICENSE](LICENSE). You may use, change and share it; a changed version that you share must stay open under the same license. The license covers the tool itself; map tiles and elevation data keep their own terms (see **Data sources & attribution** above).

Versions up to commit `2e07194` (12 December 2026), with the contributions made until then, were released under the MIT License; its notice is kept here:

<details><summary>MIT License (versions up to 2e07194)</summary>

```
MIT License

Copyright (c) 2026 Emiliyan Martinov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

---

For questions or issues, please open an issue on the [GitHub repository](https://github.com/MartinovEm/High-Resolution-Map-Generator/issues).
