/* Einstellungen für die veröffentlichte Seite. Der Production-Deploy überschreibt diese Datei
   mit dem Repo-Secret TOMTOM_KEY (siehe .github/workflows/deploy.yml). Ohne Schlüssel bleibt
   die Ebene „Verkehr live“ unsichtbar. Karten-Schlüssel stehen zwangsläufig im Seitencode:
   den Schlüssel bei TomTom auf die eigene Domain beschränken. */
window.GFM_CONFIG = window.GFM_CONFIG || {tomtom: ''};
