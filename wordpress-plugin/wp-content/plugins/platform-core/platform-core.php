<?php

if (!defined('ABSPATH')) {
  exit;
}

define('PLATFORM_CORE_VERSION', '0.1.0');

define('PLATFORM_CORE_PATH', plugin_dir_path(__FILE__));

require_once PLATFORM_CORE_PATH . 'includes/routes.php';
require_once PLATFORM_CORE_PATH . 'includes/permissions.php';
require_once PLATFORM_CORE_PATH . 'includes/auth.php';
require_once PLATFORM_CORE_PATH . 'includes/config.php';
require_once PLATFORM_CORE_PATH . 'includes/integrations.php';
require_once PLATFORM_CORE_PATH . 'includes/content.php';
require_once PLATFORM_CORE_PATH . 'includes/health.php';
