<?php

function platform_core_get_health() {
  return array(
    'status' => 'ok',
    'cache' => 'warm'
  );
}

function platform_core_purge_cache() {
  if (!platform_core_can_manage()) {
    return new WP_Error('forbidden', 'Not allowed', array('status' => 403));
  }
  return array('status' => 'ok', 'cache' => 'purged');
}
