# set the working directory
WORKDIR /app
# Use the lightweight Nginx image from the previous stage for the nginx container
FROM nginx as production-stage

COPY /dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

# Expose the port 80
EXPOSE 80

# Start Nginx to serve the application
CMD ["nginx", "-g", "daemon off;"]