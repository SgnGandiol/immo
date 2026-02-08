# CORS Configuration Fix

## Problem
```
Access to fetch at 'http://localhost:8000/graphql' from origin 'http://localhost:5173' 
has been blocked by CORS policy
```

## Solution

I've added CORS support to your Laravel application. Here's what was configured:

### Files Added/Modified

1. **config/cors.php** - CORS configuration
2. **app/Http/Middleware/CorsMiddleware.php** - Custom CORS middleware
3. **bootstrap/app.php** - Middleware registration
4. **routes/api.php** - API routes
5. **routes/web.php** - Web routes

### How It Works

The CORS middleware:
- ✅ Allows requests from `http://localhost:5173` (React frontend)
- ✅ Allows requests from `http://localhost:3000` (alternative port)
- ✅ Allows all HTTP methods (GET, POST, PUT, DELETE, OPTIONS, PATCH)
- ✅ Allows custom headers (Content-Type, Authorization, etc.)
- ✅ In development mode, allows all origins

### Environment-Based Configuration

**Development (local):**
- Allows all origins (`*`)
- Useful for testing with different ports

**Production:**
- Only allows specified origins
- Edit `app/Http/Middleware/CorsMiddleware.php` to add your domain

### Testing CORS

After applying the fix, test with:

```bash
# Terminal 1: Start backend
php artisan serve

# Terminal 2: Start frontend
cd frontend
npm run dev
```

Then access http://localhost:5173 in your browser.

### Adding More Origins

To allow additional origins, edit `app/Http/Middleware/CorsMiddleware.php`:

```php
$allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://yourdomain.com',  // Add your domain here
    'https://www.yourdomain.com',
];
```

### For Production

In production, modify the middleware to be more restrictive:

```php
public function handle(Request $request, Closure $next)
{
    $allowedOrigins = [
        'https://yourdomain.com',
        'https://www.yourdomain.com',
    ];

    // Remove the development check
    // if (app()->environment('local')) { ... }

    // Rest of the code...
}
```

### Alternative: Using fruitcake/laravel-cors Package

If you prefer a more robust solution, install the official CORS package:

```bash
composer require fruitcake/laravel-cors
```

Then publish the configuration:

```bash
php artisan vendor:publish --tag=cors
```

And register the middleware in `bootstrap/app.php`:

```php
$middleware->api(prepend: [
    \Fruitcake\Cors\HandleCors::class,
]);
```

### Troubleshooting

**Still getting CORS errors?**

1. Clear Laravel cache:
   ```bash
   php artisan cache:clear
   php artisan config:clear
   ```

2. Restart the Laravel server:
   ```bash
   php artisan serve
   ```

3. Check browser console for exact error message

4. Verify frontend is on `http://localhost:5173`

5. Verify backend is on `http://localhost:8000`

**GraphQL endpoint not found?**

Make sure Lighthouse is properly installed:

```bash
php artisan lighthouse:schema
```

This should generate the GraphQL schema and register the endpoint.

### Verification

Test the CORS configuration with curl:

```bash
curl -X OPTIONS http://localhost:8000/graphql \
  -H "Origin: http://localhost:5173" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -v
```

You should see:
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS, PATCH
Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With, Accept, Origin
```

---

**The CORS issue should now be resolved! 🎉**
