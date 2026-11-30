FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY *.html style.css /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
