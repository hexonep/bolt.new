<?php

function platform_core_get_content(WP_REST_Request $request) {
  $mode = sanitize_text_field($request->get_param('mode'));
  if (!$mode) {
    $mode = get_option('platform_core_mode', 'ecommerce');
  }
  $option_key = 'platform_core_content_' . $mode;
  $content = get_option($option_key, array());
  if (empty($content)) {
    $content = array(
      'meta' => array(
        'title' => ucfirst($mode) . ' experience',
        'description' => 'Website OS layout tuned for ' . $mode
      ),
      'blocks' => array(
        array('type' => 'hero', 'title' => ucfirst($mode) . ' hero'),
        array('type' => 'valueGrid', 'items' => array('Value A', 'Value B', 'Value C')),
        array('type' => 'featured', 'title' => 'Featured')
      )
    );
  }
  return $content;
}

function platform_core_update_content(WP_REST_Request $request) {
  if (!platform_core_can_manage()) {
    return new WP_Error('forbidden', 'Not allowed', array('status' => 403));
  }
  $mode = sanitize_text_field($request->get_param('mode'));
  if (!$mode) {
    $mode = get_option('platform_core_mode', 'ecommerce');
  }
  $payload = $request->get_json_params();
  $option_key = 'platform_core_content_' . $mode;
  update_option($option_key, $payload);
  return $payload;
}
