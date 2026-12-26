# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 14_SVG\41_SVG_Map_Optimized.spec.ts >> Verify the SVG selection
- Location: tests\14_SVG\41_SVG_Map_Optimized.spec.ts:5:1

# Error details

```
Error: locator.innerText: Error: Node is not an HTMLElement
Call log:
  - waiting for locator('path').nth(29)

```

```
Error: locator.getAttribute: Test ended.
Call log:
  - waiting for locator('path').nth(33)

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - img [ref=e7]:
        - generic [ref=e8]:
          - generic [ref=e10] [cursor=pointer]
          - generic [ref=e14] [cursor=pointer]
          - generic [ref=e17] [cursor=pointer]
      - generic: 
    - list [ref=e27]:
      - listitem [ref=e28]:
        - link "US Map" [ref=e29] [cursor=pointer]:
          - /url: /us
      - listitem [ref=e30]:
        - link "World Map" [ref=e31] [cursor=pointer]:
          - /url: /world
      - listitem [ref=e32]:
        - link "Features" [ref=e33] [cursor=pointer]:
          - /url: /features
      - listitem [ref=e34]:
        - link "Docs" [ref=e35] [cursor=pointer]:
          - /url: /docs
      - listitem [ref=e36]:
        - link "Pricing" [ref=e37] [cursor=pointer]:
          - /url: /pricing
      - listitem [ref=e38]:
        - link "Contact" [ref=e39] [cursor=pointer]:
          - /url: /contact
      - listitem [ref=e40]:
        - link "All" [ref=e41] [cursor=pointer]:
          - /url: "#"
  - generic [ref=e45]:
    - generic [ref=e46]:
      - heading "Free India SVG Maps" [level=2] [ref=e47]
      - button "Other Countries" [ref=e49] [cursor=pointer]
      - generic [ref=e52]:
        - paragraph [ref=e53]: We've created multiple SVG maps for the country of India.
        - generic [ref=e54]:
          - tablist [ref=e55]:
            - tab [expanded] [selected] [ref=e56]:
              - link "Admin Areas (level 1)" [ref=e57]:
                - /url: "#admin1"
            - tab [ref=e58]:
              - link "All of India" [ref=e59] [cursor=pointer]:
                - /url: "#all"
          - tabpanel "Admin Areas (level 1)" [ref=e60]:
            - paragraph [ref=e61]: "Below is an SVG map of the country of India. It has been cleaned and optimized for web use. Features include:"
            - list [ref=e62]:
              - listitem [ref=e63]: Simplified to load quickly with minimal loss of detail (208.4 KB).
              - listitem [ref=e64]:
                - text: "License:"
                - link "Free for Commercial and Personal Use" [ref=e65] [cursor=pointer]:
                  - /url: /resources/svg-license
                - text: (attribution appreciated!).
              - listitem [ref=e66]:
                - text: First-level administrative regions identified by
                - code [ref=e67]: name
                - text: and
                - code [ref=e68]: id
                - text: in the source code.
              - listitem [ref=e69]:
                - text: Uses the beautiful
                - link "Mercator Projection" [ref=e70] [cursor=pointer]:
                  - /url: https://en.wikipedia.org/wiki/Mercator_projection
                - text: .
            - paragraph
            - paragraph [ref=e71]:
              - img "SVG India Map Using Mercator Projection" [ref=e72]
            - paragraph [ref=e73]:
              - link "Download SVG" [ref=e74] [cursor=pointer]:
                - /url: /static/svg/country/in/admin1/in.svg
              - link "View Source GIS" [ref=e75] [cursor=pointer]:
                - /url: /gis/country/in#admin1
              - link "Customize Online as Interactive Map" [ref=e76] [cursor=pointer]:
                - /url: /ajax/set-map-abs/?url_slug=country&mapinfo_src=https://simplemaps.com/static/svg/country/in/admin1/mapinfo.js&mapdata_src=https://simplemaps.com/static/svg/country/in/admin1/mapdata.js
            - heading "Make this India map interactive and customize it online!" [level=3] [ref=e77]
            - paragraph [ref=e78]:
              - text: Our software turns this static SVG map into a zoomable, clickable, mobile-friendly map like the one below. We make it easy to customize region colors, descriptions, urls etc. and add locations like the capital city, New Delhi, to your map. Get started now with our
              - link "online customization tool" [ref=e79] [cursor=pointer]:
                - /url: /ajax/set-map-abs/?url_slug=country&mapinfo_src=https://simplemaps.com/static/svg/country/in/admin1/mapinfo.js&mapdata_src=https://simplemaps.com/static/svg/country/in/admin1/mapdata.js
              - text: .
            - generic [ref=e82]:
              - img [ref=e84]:
                - generic [ref=e85] [cursor=pointer]
                - generic [ref=e86] [cursor=pointer]
                - generic [ref=e87] [cursor=pointer]
                - generic [ref=e88] [cursor=pointer]
              - img [ref=e90]:
                - generic [ref=e92] [cursor=pointer]
                - generic [ref=e93] [cursor=pointer]
                - generic [ref=e94] [cursor=pointer]
                - generic [ref=e95] [cursor=pointer]
                - generic [ref=e96] [cursor=pointer]
                - generic [ref=e97] [cursor=pointer]
                - generic [ref=e98] [cursor=pointer]
                - generic [ref=e99] [cursor=pointer]
                - generic [ref=e100] [cursor=pointer]
                - generic [ref=e101] [cursor=pointer]
                - generic [ref=e102] [cursor=pointer]
                - generic [ref=e103] [cursor=pointer]
                - generic [ref=e104] [cursor=pointer]
                - generic [ref=e105] [cursor=pointer]
                - generic [ref=e106] [cursor=pointer]
                - generic [ref=e107] [cursor=pointer]
                - generic [ref=e108] [cursor=pointer]
                - generic [ref=e109] [cursor=pointer]
                - generic [ref=e110] [cursor=pointer]
                - generic [ref=e111] [cursor=pointer]
                - generic [ref=e112] [cursor=pointer]
                - generic [ref=e113] [cursor=pointer]
                - generic [ref=e114] [cursor=pointer]
                - generic [ref=e115] [cursor=pointer]
                - generic [ref=e116] [cursor=pointer]
                - generic [ref=e117] [cursor=pointer]
                - generic [ref=e118] [cursor=pointer]
                - generic [ref=e119] [cursor=pointer]
                - generic [ref=e120] [cursor=pointer]
                - generic [ref=e121] [cursor=pointer]
                - generic [ref=e122] [cursor=pointer]
                - generic [ref=e123] [cursor=pointer]
                - generic [ref=e124] [cursor=pointer]
                - generic [ref=e125] [cursor=pointer]
                - generic [ref=e126] [cursor=pointer]
                - generic [ref=e127] [cursor=pointer]
                - generic [ref=e128] [cursor=pointer]: Arunachal Pradesh
                - generic [ref=e129] [cursor=pointer]: Assam
                - generic [ref=e130] [cursor=pointer]: Bihar
                - generic [ref=e131] [cursor=pointer]: Gujarat
                - generic [ref=e132] [cursor=pointer]: Himachal Pradesh
                - generic [ref=e133] [cursor=pointer]: Haryana
                - generic [ref=e134] [cursor=pointer]: Jharkhand
                - generic [ref=e135] [cursor=pointer]: Jammu and Kashmir
                - generic [ref=e136] [cursor=pointer]: Karnataka
                - generic [ref=e137] [cursor=pointer]: Ladakh
                - generic [ref=e138] [cursor=pointer]: Maharashtra
                - generic [ref=e139] [cursor=pointer]: Meghalaya
                - generic [ref=e140] [cursor=pointer]: Manipur
                - generic [ref=e141] [cursor=pointer]: Madhya Pradesh
                - generic [ref=e142] [cursor=pointer]: Mizoram
                - generic [ref=e143] [cursor=pointer]: Orissa
                - generic [ref=e144] [cursor=pointer]: Punjab
                - generic [ref=e145] [cursor=pointer]: Rajasthan
                - generic [ref=e146] [cursor=pointer]: Sikkim
                - generic [ref=e147] [cursor=pointer]: Telangana
                - generic [ref=e148] [cursor=pointer]: Tamil Nadu
                - generic [ref=e149] [cursor=pointer]: Uttar Pradesh
                - generic [ref=e150] [cursor=pointer]: Uttaranchal
                - generic [ref=e151] [cursor=pointer]
            - link " Customize this map " [ref=e153] [cursor=pointer]:
              - /url: /ajax/set-map-abs/?url_slug=country&mapinfo_src=https://simplemaps.com/static/svg/country/in/admin1/mapinfo.js&mapdata_src=https://simplemaps.com/static/svg/country/in/admin1/mapdata.js
              - generic [ref=e154]: 
              - text: Customize this map
              - generic [ref=e155]: 
            - heading "Included Administrative Regions" [level=3] [ref=e156]
            - code [ref=e158]: "{ \"INAN\": \"Andaman and Nicobar\", \"INAP\": \"Andhra Pradesh\", \"INAR\": \"Arunachal Pradesh\", \"INAS\": \"Assam\", \"INBR\": \"Bihar\", \"INCH\": \"Chandigarh\", \"INCT\": \"Chhattisgarh\", \"INDH\": \"Dādra and Nagar Haveli and Damān and Diu\", \"INDL\": \"Delhi\", \"INGA\": \"Goa\", \"INGJ\": \"Gujarat\", \"INHP\": \"Himachal Pradesh\", \"INHR\": \"Haryana\", \"INJH\": \"Jharkhand\", \"INJK\": \"Jammu and Kashmir\", \"INKA\": \"Karnataka\", \"INKL\": \"Kerala\", \"INLA\": \"Ladakh\", \"INLD\": \"Lakshadweep\", \"INMH\": \"Maharashtra\", \"INML\": \"Meghalaya\", \"INMN\": \"Manipur\", \"INMP\": \"Madhya Pradesh\", \"INMZ\": \"Mizoram\", \"INNL\": \"Nagaland\", \"INOR\": \"Orissa\", \"INPB\": \"Punjab\", \"INPY\": \"Puducherry\", \"INRJ\": \"Rajasthan\", \"INSK\": \"Sikkim\", \"INTG\": \"Telangana\", \"INTN\": \"Tamil Nadu\", \"INTR\": \"Tripura\", \"INUP\": \"Uttar Pradesh\", \"INUT\": \"Uttaranchal\", \"INWB\": \"West Bengal\" }"
          - text:  
    - generic [ref=e159]:
      - heading "Resources" [level=3] [ref=e160]
      - paragraph [ref=e161]: Tools, freebies, and articles about mapping and web development. Things we've learned and want to share!
      - list [ref=e162]:
        - listitem [ref=e163]:
          - link "Introduction" [ref=e164] [cursor=pointer]:
            - /url: /resources
      - heading "Free SVG Maps" [level=3] [ref=e165]
      - list [ref=e166]:
        - listitem [ref=e167]:
          - link "All Free SVG Maps" [ref=e168] [cursor=pointer]:
            - /url: /resources/svg-maps
        - listitem [ref=e169]:
          - link "World SVG Map" [ref=e170] [cursor=pointer]:
            - /url: /resources/svg-world
        - listitem [ref=e171]:
          - link "USA SVG Map" [ref=e172] [cursor=pointer]:
            - /url: /resources/svg-us
      - heading "Free Interactive Maps" [level=3] [ref=e173]
      - list [ref=e174]:
        - listitem [ref=e175]:
          - link "Free World Map" [ref=e176] [cursor=pointer]:
            - /url: /resources/free-world-map
        - listitem [ref=e177]:
          - link "Free US Map" [ref=e178] [cursor=pointer]:
            - /url: /resources/free-us-map
        - listitem [ref=e179]:
          - link "Free Continent" [ref=e180] [cursor=pointer]:
            - /url: /resources/free-continent-map
      - heading "Data Articles" [level=3] [ref=e181]
      - list [ref=e182]:
        - listitem [ref=e183]:
          - link "CSV to Athena" [ref=e184] [cursor=pointer]:
            - /url: /resources/csv-to-athena
        - listitem [ref=e185]:
          - link "Athena over URL" [ref=e186] [cursor=pointer]:
            - /url: /resources/athena-over-url
        - listitem [ref=e187]:
          - link "Import CSV into MySQL" [ref=e188] [cursor=pointer]:
            - /url: /resources/import-csv-mysql
        - listitem [ref=e189]:
          - link "Import data subset with Power Query" [ref=e190] [cursor=pointer]:
            - /url: /resources/power-query
        - listitem [ref=e191]:
          - link "Retreive demographic data with VLOOKUP" [ref=e192] [cursor=pointer]:
            - /url: /resources/vlookup
        - listitem [ref=e193]:
          - link "Import CSV into Tableau" [ref=e194] [cursor=pointer]:
            - /url: /resources/import-tableau
        - listitem [ref=e195]:
          - link "Visualize places in QGIS" [ref=e196] [cursor=pointer]:
            - /url: /resources/cities-qgis
        - listitem [ref=e197]:
          - link "Filter places in Excel" [ref=e198] [cursor=pointer]:
            - /url: /resources/filter-excel
        - listitem [ref=e199]:
          - link "Location distance code (.js and .py)" [ref=e200] [cursor=pointer]:
            - /url: /resources/location-distance
      - heading "Map Articles" [level=3] [ref=e201]
      - list [ref=e202]:
        - listitem [ref=e203]:
          - link "Guide to MapShaper" [ref=e204] [cursor=pointer]:
            - /url: /resources/guide-to-mapshaper
        - listitem [ref=e205]:
          - link "Overlay polygons on Google Maps" [ref=e206] [cursor=pointer]:
            - /url: /resources/shapes-google-maps
        - listitem [ref=e207]:
          - link "Using Google Cloud" [ref=e208] [cursor=pointer]:
            - /url: /resources/google-cloud-project
        - listitem [ref=e209]:
          - link "Introduction to customizing SVG" [ref=e210] [cursor=pointer]:
            - /url: /resources/customize-us-svg
        - listitem [ref=e211]:
          - link "Software we use at SimpleMaps" [ref=e212] [cursor=pointer]:
            - /url: /resources/software-at-simplemaps
        - listitem [ref=e213]:
          - link "Alternative to Google Maps" [ref=e214] [cursor=pointer]:
            - /url: /resources/alternative-to-google-maps
        - listitem [ref=e215]:
          - link "Flash vs. HTML5 maps" [ref=e216] [cursor=pointer]:
            - /url: /resources/flash-vs-html5
      - heading "Data and Tools" [level=3] [ref=e217]
      - list [ref=e218]:
        - listitem [ref=e219]:
          - link "US Address/Cities Geocoder" [ref=e220] [cursor=pointer]:
            - /url: /svg/country/us-geocoder
        - listitem [ref=e221]:
          - link "World cities data (by country)" [ref=e222] [cursor=pointer]:
            - /url: /resources/free-country-cities
      - heading "Visualizations" [level=3] [ref=e223]
      - list [ref=e224]:
        - listitem [ref=e225]:
          - link "US Gold Medalists Rio 2016" [ref=e226] [cursor=pointer]:
            - /url: /viz/rio16
        - listitem [ref=e227]:
          - link "US Unemployment (auto-updated)" [ref=e228] [cursor=pointer]:
            - /url: /viz/unemployment
        - listitem [ref=e229]:
          - link "Snakes and Bears" [ref=e230] [cursor=pointer]:
            - /url: /viz/wild
        - listitem [ref=e231]:
          - link "Zip Code Visualizations" [ref=e232] [cursor=pointer]:
            - /url: /resources/zip-code-visualizations
        - listitem [ref=e233]:
          - link "County Visualizations" [ref=e234] [cursor=pointer]:
            - /url: /resources/us-counties-viz
      - heading "Links" [level=3] [ref=e235]
      - list [ref=e236]:
        - listitem [ref=e237]:
          - link "Raphael.js" [ref=e238] [cursor=pointer]:
            - /url: http://dmitrybaranovskiy.github.io/raphael/
        - listitem [ref=e239]:
          - link "MapShaper" [ref=e240] [cursor=pointer]:
            - /url: http://www.mapshaper.org/
        - listitem [ref=e241]:
          - link "Old articles about Flash maps" [ref=e242] [cursor=pointer]:
            - /url: /flash
  - paragraph [ref=e244]:
    - link "Home" [ref=e245] [cursor=pointer]:
      - /url: /
    - text: "|"
    - link "License" [ref=e246] [cursor=pointer]:
      - /url: /license
    - text: "|"
    - link "Privacy" [ref=e247] [cursor=pointer]:
      - /url: /privacy
    - text: "|"
    - link "Releases" [ref=e248] [cursor=pointer]:
      - /url: /releases
    - text: "|"
    - link "Testimonials" [ref=e249] [cursor=pointer]:
      - /url: /testimonials
    - text: "|"
    - link "Resources" [ref=e250] [cursor=pointer]:
      - /url: /resources
    - text: "|"
    - link "Documentation |" [ref=e251] [cursor=pointer]:
      - /url: /docs/
    - link "Order Lookup" [ref=e252] [cursor=pointer]:
      - /url: /updates
    - text: "|"
    - link "All Maps" [ref=e253] [cursor=pointer]:
      - /url: /all-maps
    - text: "|"
    - link "FAQs" [ref=e254] [cursor=pointer]:
      - /url: https://faqs.simplemaps.com/
    - generic [ref=e255]:
      - text: "Popular Resources:"
      - link "Free SVG Maps" [ref=e256] [cursor=pointer]:
        - /url: /resources/svg-maps
      - text: "|"
      - link "Free GIS Files" [ref=e257] [cursor=pointer]:
        - /url: /resources/gis
      - text: "|"
      - link "Free Cities Data" [ref=e258] [cursor=pointer]:
        - /url: /resources/free-country-cities
      - text: "|"
      - link "Zip Code Visualizations" [ref=e259] [cursor=pointer]:
        - /url: /resources/zip-code-visualizations
      - text: "|"
      - link "Trauma Centers by State" [ref=e260] [cursor=pointer]:
        - /url: /state/trauma-centers
      - text: "|"
      - link "Airports" [ref=e261] [cursor=pointer]:
        - /url: /airports
      - text: "|"
      - link "Geography Quizzes" [ref=e262] [cursor=pointer]:
        - /url: /resources/quizzes
    - text: SimpleMaps.com is a product of Pareto Software, LLC. © 2010-2026.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const url = 'https://simplemaps.com/svg/country/in';
  4  | 
  5  | test('Verify the SVG selection', async ({ page }) => {
  6  | 
  7  |     await page.goto(url);
  8  | 
  9  |     let allStates = await page.locator('path').all();
  10 |     for(const state of allStates) {
  11 | 
> 12 |         const className = await state.getAttribute('class');
     |                                       ^ Error: locator.getAttribute: Test ended.
  13 |         if(className?.endsWith('TG')){
  14 | 
  15 |             await state.click();
  16 |             console.log("Clicked on TG", state.innerText());
  17 |         }
  18 |     }
  19 | 
  20 |     await page.waitForTimeout(3000);
  21 | 
  22 | })
  23 | 
  24 | 
```