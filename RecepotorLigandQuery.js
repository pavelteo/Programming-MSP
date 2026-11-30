SELECT DISTINCT ?molecule ?moleculeLabel ?molweight ?formula ?smiles ?roleLabel
      WHERE {
        ?molecule wdt:P129 wd:Q1949517 ;
                  wdt:P2067 ?molweight ;
                  wdt:P274 ?formula ;
                  wdt:P233 ?smiles ;
                  wdt:P2868 ?role .

        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
