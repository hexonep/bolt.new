<?php

add_action('rest_api_init', function () {
  register_rest_route('os/v1', '/site-config', array(
    array(
      'methods' => WP_REST_Server::READABLE,
      'callback' => 'platform_core_get_site_config',
      'permission_callback' => '__return_true'
    ),
    array(
      'methods' => WP_REST_Server::EDITABLE,
      'callback' => 'platform_core_update_site_config',
      'permission_callback' => 'platform_core_can_manage'
    )
  ));

  register_rest_route('os/v1', '/me', array(
    'methods' => WP_REST_Server::READABLE,
    'callback' => 'platform_core_get_me',
    'permission_callback' => '__return_true'
  ));

  register_rest_route('os/v1', '/auth/nonce', array(
    'methods' => WP_REST_Server::CREATABLE,
    'callback' => 'platform_core_get_nonce',
    'permission_callback' => '__return_true'
  ));

  register_rest_route('os/v1', '/integrations', array(
    'methods' => WP_REST_Server::READABLE,
    'callback' => 'platform_core_get_integrations',
    'permission_callback' => 'platform_core_can_manage'
  ));

  register_rest_route('os/v1', '/integrations/(?P<key>[a-zA-Z0-9_-]+)/connect', array(
    'methods' => WP_REST_Server::CREATABLE,
    'callback' => 'platform_core_connect_integration',
    'permission_callback' => 'platform_core_can_manage'
  ));

  register_rest_route('os/v1', '/integrations/(?P<key>[a-zA-Z0-9_-]+)/disconnect', array(
    'methods' => WP_REST_Server::CREATABLE,
    'callback' => 'platform_core_disconnect_integration',
    'permission_callback' => 'platform_core_can_manage'
  ));

  register_rest_route('os/v1', '/content', array(
    array(
      'methods' => WP_REST_Server::READABLE,
      'callback' => 'platform_core_get_content',
      'permission_callback' => '__return_true'
    ),
    array(
      'methods' => WP_REST_Server::CREATABLE,
      'callback' => 'platform_core_update_content',
      'permission_callback' => 'platform_core_can_manage'
    )
  ));

  register_rest_route('os/v1', '/health', array(
    array(
      'methods' => WP_REST_Server::READABLE,
      'callback' => 'platform_core_get_health',
      'permission_callback' => '__return_true'
    ),
    array(
      'methods' => WP_REST_Server::CREATABLE,
      'callback' => 'platform_core_purge_cache',
      'permission_callback' => 'platform_core_can_manage'
    )
  ));
});
