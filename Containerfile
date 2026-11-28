FROM docker.io/library/caddy:2-alpine
WORKDIR /srv
COPY index.html styles.css /srv/
EXPOSE 8080
CMD ["caddy", "file-server", "--root", "/srv", "--listen", ":8080"]
