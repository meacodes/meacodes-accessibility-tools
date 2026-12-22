<?php
defined('ABSPATH') || exit;

// Use only the local filenames supplied by this template.
$preview = static function ($file, $width, $height, $description, $icon) {
    $relative = $file ? 'img/v2-preview/' . $file : '';
    $available = $file && is_readable(__DIR__ . '/' . $relative) && is_file(__DIR__ . '/' . $relative);
    ?>
    <figure class="dv-preview<?php echo $height > $width ? ' dv-portrait' : ''; ?>" style="aspect-ratio: <?php echo (int) $width; ?> / <?php echo (int) $height; ?>">
      <?php if ($available) : ?>
        <img src="<?php echo esc_url(plugins_url($relative, __FILE__)); ?>" alt="<?php echo esc_attr($description); ?>" width="<?php echo (int) $width; ?>" height="<?php echo (int) $height; ?>" loading="<?php echo $file === '01-toolbar.webp' ? 'eager' : 'lazy'; ?>">
      <?php else : ?>
        <div class="dv-graphic">
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="<?php echo esc_attr($icon); ?>"/></svg>
          <span><?php echo esc_html($description); ?></span>
        </div>
      <?php endif; ?>
    </figure>
    <?php
};
?>
<div class="dv">
  <header class="dv-hero">
    <div class="dv-intro">
      <p class="dv-eyebrow"><?php esc_html_e('MEACODES ACCESSIBILITY TOOLS', 'meacodes-accessibility-tools'); ?></p>
      <h1><?php esc_html_e('Accessibility. Reimagined.', 'meacodes-accessibility-tools'); ?></h1>
      <p class="dv-subtitle"><?php esc_html_e('Discover the next generation of Meacodes.', 'meacodes-accessibility-tools'); ?></p>
      <p><?php esc_html_e('Version 2.0 brings navigation, personalization and a broader accessibility toolkit together in a redesigned, modular toolbar.', 'meacodes-accessibility-tools'); ?></p>
      <span class="dv-status"><?php esc_html_e('In Development', 'meacodes-accessibility-tools'); ?></span>
    </div>
    <?php $preview('01-toolbar.webp', 1586, 992, __('Redesigned accessibility toolbar', 'meacodes-accessibility-tools'), 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M13 7a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M6 10l6 1 6-1 M12 11v3l-3 4 M12 14l3 4'); ?>
  </header>
  <section class="dv-section"><h2><?php esc_html_e('A smarter way to navigate', 'meacodes-accessibility-tools'); ?></h2>
    <div class="dv-cards">
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Content search in the redesigned toolbar', 'meacodes-accessibility-tools'), 'M15 15l6 6 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0'); ?>
        <div><h3><?php esc_html_e('Content Search', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Find relevant content within a website more easily.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Page structure navigation', 'meacodes-accessibility-tools'), 'M4 4h8v5H4z M7 9v10h5 M7 13h5 M13 11h7v4h-7z M13 17h7v4h-7z'); ?>
        <div><h3><?php esc_html_e('Page Structure', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Explore the structure of a page and move between its sections.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Keyboard navigation helper', 'meacodes-accessibility-tools'), 'M2 6h20v12H2z M5 10h1m2 0h1m2 0h1m2 0h1m2 0h1 M7 14h10'); ?>
        <div><h3><?php esc_html_e('Keyboard Navigation Helper', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Get help moving through a page with the keyboard.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Integrated screen reader controls', 'meacodes-accessibility-tools'), 'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14'); ?>
        <div><h3><?php esc_html_e('Screen Reader', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Listen to page content with integrated screen-reading tools.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
    </div>
  </section>
  <section class="dv-section"><h2><?php esc_html_e('Personalized for every user', 'meacodes-accessibility-tools'); ?></h2>
    <div class="dv-cards">
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Accessibility profile selection', 'meacodes-accessibility-tools'), 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-2a8 6 0 0 1 16 0v2'); ?>
        <div><h3><?php esc_html_e('Accessibility Profiles', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Personalize the accessibility experience with a configuration that suits you.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('The Attention Drawer interface', 'meacodes-accessibility-tools'), 'M3 5h18v14H3z M3 12h5l2 3h4l2-3h5'); ?>
        <div><h3><?php esc_html_e('Attention Drawer', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Explore a dedicated space for attention-related tools.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 1280, 800, __('Translation and font customization controls', 'meacodes-accessibility-tools'), 'M2 6h12 M8 3v3 M5 6q0 7 7 10 M12 6q-1 6-9 11 M14 21l4-11 4 11 M16 17h5'); ?>
        <div><h3><?php esc_html_e('Auto Translate and Fonts', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Explore multilingual tools and a wider choice of fonts.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
      <article class="dv-card">
        <?php $preview(null, 800, 1200, __('Mobile accessibility toolbar in portrait orientation', 'meacodes-accessibility-tools'), 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z M10 18h4'); ?>
        <div><h3><?php esc_html_e('Mobile Experience', 'meacodes-accessibility-tools'); ?></h3><p><?php esc_html_e('Explore the redesigned accessibility toolbar on a smaller screen.', 'meacodes-accessibility-tools'); ?></p></div>
      </article>
    </div>
  </section>
  <section class="dv-section"><h2><?php esc_html_e('A more complete accessibility toolkit', 'meacodes-accessibility-tools'); ?></h2>
    <div class="dv-groups">
      <div><h3><?php esc_html_e('Text Adjustments', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Font Size Controls', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Line Height Controls', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Letter Spacing Controls', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Dyslexia-Friendly Font', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Visual Adjustments', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('High Contrast Mode', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Grayscale Mode', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Smart Contrast', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Invert Colors', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Dark Mode', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Light Mode', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Reading Aids', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Big Cursor', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Reading Guide', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Reading Mask', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Content Adjustments', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Underlined Links', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Highlight Links', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Remove All Images', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Media and Animation', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Mute All Sounds', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Disable All Animations', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Language and Fonts', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Auto Translate', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Fonts', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Navigation', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Search', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Keyboard Navigation Helper', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Page Structure', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Assistive Tools', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Screen Reader', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
      <div><h3><?php esc_html_e('Personalization', 'meacodes-accessibility-tools'); ?></h3><ul>
        <li><?php esc_html_e('Accessibility Profiles', 'meacodes-accessibility-tools'); ?></li>
        <li><?php esc_html_e('Attention Drawer', 'meacodes-accessibility-tools'); ?></li>
      </ul></div>
    </div>
  </section>
  <section class="dv-admin dv-section">
    <div><h2><?php esc_html_e('More control for administrators', 'meacodes-accessibility-tools'); ?></h2><ul><li><?php esc_html_e('Import / Export', 'meacodes-accessibility-tools'); ?></li><li><?php esc_html_e('Custom Icons', 'meacodes-accessibility-tools'); ?></li><li><?php esc_html_e('Modular Architecture', 'meacodes-accessibility-tools'); ?></li><li><?php esc_html_e('Redesigned customization experience', 'meacodes-accessibility-tools'); ?></li></ul></div>
    <?php $preview('10-admin.webp', 1586, 992, __('Redesigned administrator customization interface', 'meacodes-accessibility-tools'), 'M3 6h6m4 0h8 M3 12h11m4 0h3 M3 18h3m4 0h11 M9 3v6 M15 9v6 M7 15v6'); ?>
  </section>
  <section class="dv-support dv-section">
    <h2><?php esc_html_e('Help Us Build the Future of Accessibility', 'meacodes-accessibility-tools'); ?></h2><p><?php esc_html_e('Meacodes is an independently developed accessibility project. Your support helps us dedicate more time to development, testing, security improvements, and making accessibility tools available to everyone.', 'meacodes-accessibility-tools'); ?></p><p><?php esc_html_e('Every contribution, no matter its size, makes a difference.', 'meacodes-accessibility-tools'); ?></p>
    <div class="dv-actions"><a href="https://nowpayments.io/donation/meacodestoolbar" aria-describedby="dv-provider"><?php esc_html_e('Support Development', 'meacodes-accessibility-tools'); ?></a>
      <a href="https://github.com/meacodes/meacodes-accessibility-tools"><?php esc_html_e('Contribute on GitHub', 'meacodes-accessibility-tools'); ?></a></div>
    <small id="dv-provider"><?php esc_html_e('External donation page hosted by NOWPayments.', 'meacodes-accessibility-tools'); ?></small><p class="dv-note"><?php esc_html_e('Donations are entirely optional and are not required to use the plugin.', 'meacodes-accessibility-tools'); ?></p>
  </section>
  <footer class="dv-footer"><h2><?php esc_html_e('The next chapter is in development.', 'meacodes-accessibility-tools'); ?></h2><p><?php esc_html_e('Version 2.0 is currently under development. Features and designs are subject to change.', 'meacodes-accessibility-tools'); ?></p>
    <div><a href="https://github.com/meacodes"><?php esc_html_e('Meacodes on GitHub', 'meacodes-accessibility-tools'); ?></a><a href="https://github.com/meacodes/meacodes-accessibility-tools"><?php esc_html_e('Plugin repository', 'meacodes-accessibility-tools'); ?></a></div>
  </footer>
</div>
