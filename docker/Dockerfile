FROM php:8.3-apache

# Install required PHP extensions (PDO MySQL + MySQLi)
RUN docker-php-ext-install pdo pdo_mysql mysqli

# Enable Apache modules for clean routing and security headers
RUN a2enmod rewrite headers

# Copy custom PHP & Apache security configuration
COPY docker/php.ini /usr/local/etc/php/conf.d/99-stepmind-security.ini
COPY docker/apache-vhost.conf /etc/apache2/sites-available/000-default.conf

# Hide Apache version signature globally
RUN printf "ServerTokens Prod\nServerSignature Off\n" > /etc/apache2/conf-available/security-hardening.conf \
    && a2enconf security-hardening

WORKDIR /var/www/html

EXPOSE 80
