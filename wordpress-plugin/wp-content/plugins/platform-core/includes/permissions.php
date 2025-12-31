<?php

function platform_core_can_manage() {
  return current_user_can('manage_options');
}
