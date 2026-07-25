# Utiliza una imagen ligera de Nginx para servir la aplicación.
FROM nginx:alpine

# Copia la compilación de Angular al directorio público de Nginx.
COPY dist/frontend-angular/browser /usr/share/nginx/html

# Expone el puerto 80 del contenedor.
EXPOSE 80