import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.environ.get("GFM_CACHE", os.path.join(ROOT, ".cache"))
OUT = os.environ.get("GFM_OUT", os.path.join(ROOT, "web", "data"))

# Stadtgebiet München (großzügig), WGS84: xmin, ymin, xmax, ymax
BBOX = (11.36, 48.06, 11.73, 48.25)
# Umland nur fürs Routing (Prüfgebiet): rund 30 km um die Stadt, damit Autobahn und Landstraße drin sind
BBOX_UMLAND = (10.85, 47.75, 12.25, 48.60)

GEOPORTAL = "https://geoportal.muenchen.de/geoserver/{ws}/ows?service=WFS&version=1.1.0&request=GetFeature&typeName={ws}:{layer}&outputFormat=application/json&srsName=EPSG:4326"

# Offizielle Ebenen der Stadt München (Datenlizenz Deutschland – Namensnennung 2.0)
CITY_LAYERS = {
    "baustellen": ("mor_wfs", "baustellen_opendata"),
    "ampeln": ("mor_wfs", "lsa_opendata"),
    "fahrradstrassen": ("mor_wfs", "rad_fahrradstrassen_line"),
    "verkehrsberuhigt": ("mor_wfs", "fussver_verkehrsberuhigte_bereiche_flaechen_poly"),
    "tempo30zonen": ("mor_wfs", "rad_rsp_tempo30zone_poly"),
    "fussgaengerzonen": ("mor_wfs", "rad_rsp_fussg_zone"),
    "einbahn_radfrei": ("mor_wfs", "rad_rsp_rad_freig_einbahn_poly"),
    "stadtbezirke": ("gsm_wfs", "vablock_stadtbezirk"),
}

KITAS_CSV = "https://opendata.muenchen.de/dataset/21d97a9e-1e94-4a0c-86d1-3c1539bcb18b/resource/b6e9a48f-4892-47c4-ae97-37d1bc7ec993/download/open_data-kitas_2026_04_09.csv"
UNFALLATLAS = "https://www.opengeodata.nrw.de/produkte/transport_verkehr/unfallatlas/Unfallorte{year}_EPSG25832_CSV.zip"
UNFALL_YEARS = [2021, 2022, 2023, 2024, 2025]
AUTOBAHNEN = ["A8", "A9", "A92", "A94", "A95", "A96", "A99", "A995"]
AUTOBAHN_API = "https://verkehr.autobahn.de/o/autobahn/{road}/services/roadworks"
FERIEN_API = "https://openholidaysapi.org/SchoolHolidays?countryIsoCode=DE&subdivisionCode=DE-BY&languageIsoCode=DE&validFrom={a}&validTo={b}"
