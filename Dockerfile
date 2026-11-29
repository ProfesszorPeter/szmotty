FROM nginx:alpine

COPY *.html style.css menu.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
