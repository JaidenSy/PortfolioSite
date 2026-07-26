// A static file server for the built frontend.
//
// The site's content lives in frontend/src/content.ts and is compiled into the
// bundle, so there is no API and no database. This binary exists only to serve
// build/ and to send unknown paths back to index.html.
package main

import (
	"log"
	"net/http"
	"os"
	"path/filepath"
)

const buildDir = "../frontend/build"

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	if _, err := os.Stat(filepath.Join(buildDir, "index.html")); err != nil {
		log.Fatalf("no build found at %s — run `npm run build` in frontend/ first", buildDir)
	}

	http.HandleFunc("/", serve)

	log.Printf("serving %s on http://localhost:%s", buildDir, port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}

func serve(w http.ResponseWriter, r *http.Request) {
	// filepath.Clean on the joined path keeps "../" out of the served root.
	path := filepath.Join(buildDir, filepath.Clean("/"+r.URL.Path))

	if info, err := os.Stat(path); err != nil || info.IsDir() {
		http.ServeFile(w, r, filepath.Join(buildDir, "index.html"))
		return
	}

	http.ServeFile(w, r, path)
}
