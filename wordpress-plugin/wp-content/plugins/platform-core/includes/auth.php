<?php

function platform_core_get_nonce() {
  if (!is_user_logged_in()) {
    return new WP_Error('forbidden', 'Not authenticated', array('status' => 401));
  }
  return array('nonce' => wp_create_nonce('wp_rest'));
}

function platform_core_get_me() {
  if (!is_user_logged_in()) {
    return new WP_Error('forbidden', 'Not authenticated', array('status' => 401));
  }
  $user = wp_get_current_user();
  return array(
    'id' => $user->ID,
    'name' => $user->display_name,
    'capabilities' => array_keys($user->allcaps)
  );
}
