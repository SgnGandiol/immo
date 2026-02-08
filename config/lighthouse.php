<?php

return [
    'schema' => [
        'register' => [
            base_path('graphql/schema.graphql'),
        ],
    ],

    'namespaces' => [
        'models' => 'App\\Models',
        'queries' => 'App\\GraphQL\\Queries',
        'mutations' => 'App\\GraphQL\\Mutations',
        'subscriptions' => 'App\\GraphQL\\Subscriptions',
        'interfaces' => 'App\\GraphQL\\Interfaces',
        'unions' => 'App\\GraphQL\\Unions',
        'scalars' => 'App\\GraphQL\\Scalars',
        'directives' => 'App\\GraphQL\\Directives',
        'validators' => 'App\\GraphQL\\Validators',
    ],

    'cache' => [
        'enable' => env('LIGHTHOUSE_CACHE_ENABLE', true),
        'key' => env('LIGHTHOUSE_CACHE_KEY', 'lighthouse-schema'),
    ],

    'security' => [
        'max_query_complexity' => null,
        'max_depth' => null,
        'disable_introspection' => env('LIGHTHOUSE_DISABLE_INTROSPECTION', false),
    ],

    'pagination' => [
        'default_count' => env('LIGHTHOUSE_PAGINATION_DEFAULT_COUNT', 15),
        'max_count' => env('LIGHTHOUSE_PAGINATION_MAX_COUNT', 100),
    ],

    'debug' => env('APP_DEBUG', false),

    'route' => [
        'uri' => '/graphql',
        'name' => 'graphql',
        'uses' => 'Nuwave\\Lighthouse\\Support\\Http\\Controllers\\GraphQLController@query',
        'middleware' => ['api'],
    ],

    'graphiql' => [
        'uri' => '/graphiql',
        'name' => 'graphiql',
        'enabled' => env('LIGHTHOUSE_GRAPHIQL_ENABLED', true),
    ],

    'subscriptions' => [
        'storage' => 'redis',
        'storage_path' => 'lighthouse-subscriptions',
        'broadcaster' => env('LIGHTHOUSE_BROADCASTER', 'pusher'),
    ],

    'defer' => [
        'enable' => true,
    ],

    'error_handlers' => [],

    'field_middleware' => [
        \Nuwave\Lighthouse\Schema\Directives\BaseDirective::class,
    ],

    'directives' => [
        'all' => true,
    ],

    'transactional_mutations' => env('LIGHTHOUSE_TRANSACTIONAL_MUTATIONS', true),
];
