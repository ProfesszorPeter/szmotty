FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY *.html style.css menu.js gallery.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
