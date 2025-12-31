<?php

function platform_core_get_site_config() {
  $mode = get_option('platform_core_mode', 'ecommerce');
  $preset_id = get_option('platform_core_preset_id', 'ecommerce-1');
  $nav_model = get_option('platform_core_nav_model', 'bottomTabsNative');
  $nonce = is_user_logged_in() ? wp_create_nonce('wp_rest') : null;
  return array(
    'mode' => $mode,
    'preset_id' => $preset_id,
    'nav_model' => $nav_model,
    'nonce' => $nonce
  );
}

function platform_core_update_site_config(WP_REST_Request $request) {
  if (!platform_core_can_manage()) {
    return new WP_Error('forbidden', 'Not allowed', array('status' => 403));
  }
  $mode = $request->get_param('mode');
  $preset_id = $request->get_param('preset_id');
  $nav_model = $request->get_param('nav_model');
  if ($mode) {
    update_option('platform_core_mode', sanitize_text_field($mode));
  }
  if ($preset_id) {
    update_option('platform_core_preset_id', sanitize_text_field($preset_id));
  }
  if ($nav_model) {
    update_option('platform_core_nav_model', sanitize_text_field($nav_model));
  }
  return platform_core_get_site_config();
}
