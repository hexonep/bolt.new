<?php

function platform_core_get_integrations() {
  $default = array(
    array('key' => 'crm', 'name' => 'CRM', 'status' => 'disconnected'),
    array('key' => 'analytics', 'name' => 'Analytics', 'status' => 'disconnected'),
    array('key' => 'payments', 'name' => 'Payments', 'status' => 'disconnected')
  );
  $saved = get_option('platform_core_integrations', array());
  $integrations = array();
  foreach ($default as $item) {
    $status = isset($saved[$item['key']]) ? $saved[$item['key']] : $item['status'];
    $integrations[] = array('key' => $item['key'], 'name' => $item['name'], 'status' => $status);
  }
  return $integrations;
}

function platform_core_connect_integration(WP_REST_Request $request) {
  if (!platform_core_can_manage()) {
    return new WP_Error('forbidden', 'Not allowed', array('status' => 403));
  }
  $key = sanitize_text_field($request['key']);
  $saved = get_option('platform_core_integrations', array());
  $saved[$key] = 'connected';
  update_option('platform_core_integrations', $saved);
  return array('key' => $key, 'status' => 'connected');
}

function platform_core_disconnect_integration(WP_REST_Request $request) {
  if (!platform_core_can_manage()) {
    return new WP_Error('forbidden', 'Not allowed', array('status' => 403));
  }
  $key = sanitize_text_field($request['key']);
  $saved = get_option('platform_core_integrations', array());
  $saved[$key] = 'disconnected';
  update_option('platform_core_integrations', $saved);
  return array('key' => $key, 'status' => 'disconnected');
}
