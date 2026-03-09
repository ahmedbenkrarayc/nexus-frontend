#!/bin/sh

# Non-invasive runtime configuration replacement
# This finds the default local URLs in the built Angular files and replaces them with environment variables.

echo "Replacing Auth API URL: http://localhost:8081/api -> ${AUTH_API_URL}"
find /usr/share/nginx/html -type f -name "*.js" -exec sed -i "s|http://localhost:8081/api|${AUTH_API_URL}|g" {} +

echo "Replacing Core API URL: http://localhost:8080/api -> ${CORE_API_URL}"
find /usr/share/nginx/html -type f -name "*.js" -exec sed -i "s|http://localhost:8080/api|${CORE_API_URL}|g" {} +

# Start Nginx in foreground
nginx -g 'daemon off;'
