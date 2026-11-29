FROM nginx:alpine

COPY *.html style.css /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
