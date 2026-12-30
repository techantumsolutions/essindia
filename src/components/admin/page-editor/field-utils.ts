export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type FieldType =
  | 'text'
  | 'textarea'
  | 'richtext'
  | 'number'
  | 'boolean'
  | 'color'
  | 'image'
  | 'url'
  | 'icon'
  | 'object'
  | 'array'
  | 'countryCode'
  | 'topicSelect'
  | 'industrySelect'
  | 'formSelect'
  | 'ratingSelect'
  | 'date'
  | 'null';

/** Fields editors should not change — heading level is fixed in the component. */
export function isHiddenCmsField(key: string, sectionType?: string, keyPath?: string): boolean {
  const lower = key.toLowerCase();
  if (lower === 'headingtag' || lower === 'titletag') return true;
  if (lower === 'overviewimages' || lower.startsWith('overviewimage')) return true;
  if ((sectionType === 'career-hero' || sectionType === 'quality-hero') && (
    key === 'titleGradientFrom' ||
    key === 'titleGradientTo' ||
    key === 'titleGradientStart' ||
    key === 'titleGradientEnd' ||
    key === 'enableTitleGradientAnimation' ||
    lower.includes('titlegradient')
  )) {
    return true;
  }
  if ((sectionType === 'case-study-detail' || sectionType === 'case-study-detail-block') && key === 'bgColor') return true;
  if (sectionType === 'blog-list-block' && (lower === 'bgimage' || key === 'bgImage')) return true;

  if (sectionType === 'blog-detail-block') {
    if (
      key === 'type' ||
      key === 'id' ||
      key === 'authorName' ||
      key === 'authorAvatar' ||
      key === 'image' ||
      key === 'contentHtml' ||
      key === 'description' ||
      key === 'title'
    ) {
      return true;
    }
  }

  // Hide top-level title, categoryTabs, image, and title fields for categories in AssFeaturesGrid section
  if (sectionType === 'ass-features-grid') {
    if (lower === 'categorytabs' || lower === 'category_tabs') return true;
    if (!keyPath || keyPath === key) {
      if (lower === 'title') return true;
    }
    if (keyPath && keyPath.includes('categories') && !keyPath.includes('items')) {
      if (lower === 'image' || lower === 'title') {
        return true;
      }
    }
  }

  // Restrict why-ess (Value Prop) section to title, titleColor, description, image1, image2, image3, and reasons (with title and description)
  if (sectionType === 'why-ess') {
    if (key === 'points') return true;
    const allowed = ['title', 'titleColor', 'description', 'image1', 'image2', 'image3', 'reasons'];
    if (keyPath && keyPath !== key) {
      const allowedPointFields = ['title', 'description'];
      if (!allowedPointFields.includes(key)) return true;
    } else {
      if (!allowed.includes(key)) return true;
    }
  }

  if (sectionType === 'about-us-mission-vision' && (lower === 'items' || lower === 'tag' || key === 'items' || key === 'tag')) {
    return true;
  }

  if (sectionType === 'about-us-services-overview' && keyPath?.includes('items') && (lower === 'description' || lower === 'desc')) {
    return true;
  }

  if (sectionType === 'judicial-overview' && (keyPath?.includes('cards') || lower === 'contact' || key === 'contact')) {
    if (lower === 'contact' || key === 'contact') return true;
  }

  if (sectionType === 'judicial-features') {
    if (keyPath?.includes('features') && lower === 'image') return true;
    if (lower === 'desc2' || key === 'desc2') return true;
  }

  if (sectionType === 'ass-intro' && (lower === 'paragraphs' || key === 'paragraphs')) {
    return true;
  }

  if (sectionType === 'ass-functionalities' && keyPath && (keyPath.includes('items.') || keyPath.includes('items['))) {
    if (lower === 'description' || lower === 'desc' || lower === 'image' || lower.includes('cta')) {
      return true;
    }
  }

  if (sectionType === 'ass-enterprise' && keyPath && (keyPath.includes('cards.') || keyPath.includes('cards['))) {
    if (lower === 'description' || lower === 'desc' || lower === 'contact' || key === 'contact') {
      return true;
    }
  }

  if (sectionType === 'rpa-overview-metrics' && (keyPath?.includes('cards') || lower === 'contact' || key === 'contact')) {
    if (lower === 'contact' || key === 'contact') return true;
  }

  if (sectionType === 'fmcg-logos' && (keyPath?.includes('logos') || lower === 'alt' || key === 'alt')) {
    if (lower === 'alt' || key === 'alt') return true;
  }

  if (sectionType === 'fmcg-tabs') {
    if (lower === 'title') return true;
    if (lower === 'image' && (!keyPath || !keyPath.includes('questions'))) {
      return true;
    }
  }

  if (sectionType === 'europe-hero') {
    const hiddenEuropeHeroFields = [
      'backgroundgradient',
      'heroillustration',
      'enableillustration',
      'enableanimation',
      'hidesection',
      'internalname',
      'anchorid',
      'backgroundcolor',
      'backgroundimage',
      'containerwidth',
      'sectionpaddingtop',
      'sectionpaddingbottom',
      'theme',
      'textalignment',
      'customclasses',
    ];
    if (hiddenEuropeHeroFields.includes(lower)) return true;
  }

  if (sectionType === 'landing2-modules' && keyPath && (keyPath.includes('modules.') || keyPath.includes('modules['))) {
    if (lower.includes('ctaurl') || lower.includes('cta_url')) return false;
    if (lower === 'description' || lower === 'desc' || lower.includes('cta') || lower.includes('button')) {
      return true;
    }
  }

  return false;
}

/**
 * Semantic HTML tag used on the frontend for this text field (informational label only).
 */
export function getHeadingTagForField(
  key: string,
  sectionType?: string,
  keyPath?: string
): string | null {
  const lower = key.toLowerCase();
  const path = (keyPath || key).toLowerCase();

  if (
    lower.endsWith('color') ||
    lower.endsWith('url') ||
    lower.endsWith('link') ||
    lower.endsWith('href') ||
    lower.includes('image') ||
    lower.includes('formtype') ||
    lower === 'codetext' ||
    (lower.includes('bg') && lower !== 'badge') ||
    lower.includes('border')
  ) {
    return null;
  }

  const nestedInCard =
    /\b(cards?|items?|features?|modules?|slides?|stats?|links?|tabs?|services?|points?|products?|operations?)\b/.test(
      path
    ) && /\.\d+\./.test(path);

  if (
    lower === 'badgetext' ||
    lower === 'badge' ||
    lower.includes('badge') ||
    lower.includes('tag') ||
    lower === 'tag' ||
    lower === 'tagtext' ||
    lower === 'tagtext1' ||
    lower === 'tagtext2' ||
    lower === 'tagtext3' ||
    lower === 'tag1text' ||
    lower === 'tag2text' ||
    lower === 'tag3text' ||
    lower === 'smalltitle'
  ) {
    return 'SPAN';
  }

  if (lower === 'subtitle' || lower === 'subheading' || lower === 'resultssubtitle') {
    return 'P';
  }

  if (
    lower === 'description' ||
    lower === 'descriptiontext' ||
    lower.endsWith('description') ||
    lower === 'abouttext'
  ) {
    return 'P';
  }

  const isHeroSection =
    !!sectionType &&
    (sectionType.includes('-hero') ||
      sectionType === 'hero' ||
      sectionType === 'not-found-hero' ||
      sectionType.endsWith('hero'));

  if (nestedInCard && (lower === 'title' || lower === 'name' || lower === 'label' || lower === 'heading')) {
    return 'H3';
  }

  if (
    lower === 'title' ||
    lower === 'titletext' ||
    lower === 'heading' ||
    lower === 'headingtext' ||
    lower === 'sectiontitle' ||
    lower === 'overviewtitle' ||
    lower === 'challengetitle' ||
    lower === 'solutionstitle' ||
    lower === 'resultstitle' ||
    lower === 'abouttitle' ||
    lower === 'whytitle' ||
    lower === 'formheader'
  ) {
    return isHeroSection ? 'H1' : 'H2';
  }

  if (
    lower === 'contenttitle' ||
    lower === 'tabtitle' ||
    lower === 'detailtitle' ||
    lower === 'lefttitle' ||
    lower === 'righttitle'
  ) {
    return 'H3';
  }

  if (lower === 'label' && !nestedInCard) {
    return 'H3';
  }

  return null;
}

function baseHumanLabel(key: string): string {
  if (key === 'headingH1') return 'Page H1';
  if (key === 'overviewTitle') return 'Title';
  if (key === 'overviewParagraphs') return 'Description';
  if (key === 'overviewImages') return 'Image Uploads';
  if (key === 'challengeTitle') return 'Title';
  if (key === 'challengeDescription') return 'Description';
  if (key === 'challengeImage') return 'Image Upload';
  if (key === 'solutionsTitle') return 'Title';
  if (key === 'solutionsDescription') return 'Description';
  if (key === 'solutionModules') return 'Items';
  if (key === 'icon') return 'Icon Upload';
  if (key === 'name') return 'Item Name';
  if (key === 'subtitle' || key === 'smallTitle') return 'Tag';
  if (key === 'tagText1' || key === 'tag1Text') return 'Tag Text 1';
  if (key === 'tagText2' || key === 'tag2Text') return 'Tag Text 2';
  if (key === 'tagText3' || key === 'tag3Text') return 'Tag Text 3';
  if (key === 'resultsTitle') return 'Title';
  if (key === 'resultsSubtitle') return 'Subtitle';
  if (key === 'resultsItems') return 'Points';
  if (key === 'resultsCtaDescription') return 'CTA Description';
  if (key === 'bgImage') return 'Background Image';
  if (key === 'overlayColor') return 'Background Overlay Color';
  if (key === 'ctaBgColor') return 'Badge / CTA Background Color';
  if (key === 'ctaTextColor') return 'Badge / CTA Text Color';
  if (key === 'badgeBgColor') return 'Badge Background Color';
  if (key === 'badgeColor' || key === 'badgeTextColor') return 'Badge Text Color';
  if (key === 'badgeBorderColor') return 'Badge Border Color';
  if (key === 'headingColor') return 'Heading Primary Color';
  if (key === 'headingSecondaryColor') return 'Heading Secondary Color';
  if (key === 'titleColor') return 'Title Text Color';
  if (key === 'subtitleColor') return 'Subtitle Text Color';
  if (key === 'paragraphColor') return 'Paragraph Text Color';
  if (key === 'itemTitleColor') return 'Item Title Text Color';
  if (key === 'itemDescriptionColor') return 'Item Description Text Color';
  if (key === 'backgroundColor') return 'Background Color';
  if (key === 'statNumberColor') return 'Statistic Number Color';
  if (key === 'statLabelColor') return 'Statistic Label Color';
  if (key === 'titleSecondaryColor') return 'Title Secondary Color';
  if (key === 'highlightedWordIndices') return 'Highlighted Word Positions';
  if (key === 'titleGradientFrom' || key === 'titleGradientStart') return 'Title Gradient Start Color';
  if (key === 'titleGradientTo' || key === 'titleGradientEnd') return 'Title Gradient End Color';
  if (key === 'gradientFrom') return 'Hero BG Gradient 1 (Start Color)';
  if (key === 'gradientVia') return 'Hero BG Gradient 2 (Middle Color)';
  if (key === 'gradientTo') return 'Hero BG Gradient 3 (End Color)';
  if (key === 'enableTitleGradientAnimation' || key === 'enableGradientAnimation' || key === 'animateTitleGradient') return 'Enable Title Gradient Animation';
  if (key === 'descriptionColor') return 'Description Text Color';
  if (key === 'button1Color') return 'Button 1 Text Color';
  if (key === 'button2Color') return 'Button 2 Text Color';
  if (key === 'bgColor') return 'Background Color';
  if (key === 'valueColor') return 'Value Color';
  if (key === 'labelColor') return 'Label Color';
  if (key === 'solutionColor') return 'Solution Text Color';
  if (key === 'tabRailBgColor') return 'Tab Rail Background Color';
  if (key === 'tabTitleColor') return 'Tab Title Color';
  if (key === 'tabDescriptionColor') return 'Tab Description Color';
  if (key === 'imageBoxBgColor') return 'Image Box Background Color';
  if (key === 'iconBoxGradientTo') return 'Icon Box Gradient End Color';
  if (key === 'cardLabelColor') return 'Card Label Color';
  if (key === 'stepNumberBgColor') return 'Step Number Background Color';
  if (key === 'stepNumberTextColor') return 'Step Number Text Color';
  if (key === 'categoryBgColor') return 'Category Background Color';
  if (key === 'categoryTextColor') return 'Category Text Color';
  if (key === 'nameColor') return 'Name Color';
  if (key === 'designationColor') return 'Designation Color';
  if (key === 'companyBgColor') return 'Company Badge Background Color';
  if (key === 'companyTextColor') return 'Company Badge Text Color';
  if (key === 'starActiveColor') return 'Active Star Color';
  if (key === 'starInactiveColor') return 'Inactive Star Color';
  if (key === 'quoteColor') return 'Quote Text Color';
  if (key === 'questionColor') return 'Question Text Color';
  if (key === 'answerColor') return 'Answer Text Color';
  if (key === 'iconActiveColor') return 'Active Icon Color';
  if (key === 'iconBorderColor') return 'Icon Border Color';
  if (key === 'leftPanelBgColor') return 'Left Panel Background Color';
  if (key === 'whatWeGetLabelColor') return 'What You Get Label Color';
  if (key === 'itemCardBgColor') return 'Item Card Background Color';
  if (key === 'itemCardBorderColor') return 'Item Card Border Color';
  if (key === 'itemTextColor') return 'Item Text Color';
  if (key === 'contactBoxBgColor') return 'Contact Box Background Color';
  if (key === 'contactBoxBorderColor') return 'Contact Box Border Color';
  if (key === 'contactIconColor') return 'Contact Icon Color';
  if (key === 'contactTitleColor') return 'Contact Title Color';
  if (key === 'phoneColor') return 'Phone Number Color';
  if (key === 'formTitleColor') return 'Form Title Color';
  if (key === 'formLabelColor') return 'Form Label Color';
  if (key === 'formInputBgColor') return 'Form Input Background Color';
  if (key === 'formInputTextColor') return 'Form Input Text Color';
  if (key === 'formInputBorderColor') return 'Form Input Border Color';
  if (key === 'formButtonBgColor') return 'Form Button Background Color';
  if (key === 'formButtonHoverBgColor') return 'Form Button Hover Background Color';
  if (key === 'formButtonTextColor') return 'Form Button Text Color';
  if (key === 'formButtonHoverTextColor') return 'Form Button Hover Text Color';
  if (key === 'formButtonBorderColor') return 'Form Button Border Color';
  if (key === 'noteColor') return 'Note Text Color';
  if (key === 'primaryCtaBgColor') return 'Primary Button Background Color';
  if (key === 'primaryCtaHoverBgColor') return 'Primary Button Hover Background Color';
  if (key === 'primaryCtaTextColor') return 'Primary Button Text Color';
  if (key === 'primaryCtaHoverTextColor') return 'Primary Button Hover Text Color';
  if (key === 'primaryCtaBorderColor') return 'Primary Button Border Color';
  if (key === 'secondaryCtaBgColor') return 'Secondary Button Background Color';
  if (key === 'secondaryCtaHoverBgColor') return 'Secondary Button Hover Background Color';
  if (key === 'secondaryCtaTextColor') return 'Secondary Button Text Color';
  if (key === 'secondaryCtaHoverTextColor') return 'Secondary Button Hover Text Color';
  if (key === 'secondaryCtaBorderColor') return 'Secondary Button Border Color';
  if (key === 'ctaHoverBgColor') return 'Button Hover Background Color';
  if (key === 'ctaHoverTextColor') return 'Button Hover Text Color';
  if (key === 'ctaBorderColor') return 'Button Border Color';
  if (key === 'iconBoxBgColor') return 'Icon Box Background Color';
  if (key === 'iconColor') return 'Icon Color';
  if (key === 'cardTitleColor') return 'Card Title Color';
  if (key === 'cardDescriptionColor') return 'Card Description Color';
  if (key === 'cardBorderColor') return 'Card Border Color';
  if (key === 'arrowBorderColor') return 'Arrow Border Color';
  if (key === 'tabsBgColor') return 'Tabs Background Color';
  if (key === 'headingTextColor') return 'Heading Text Color';
  if (key === 'subheadingTextColor') return 'Subheading Text Color';
  if (key === 'questionTextColor') return 'Question Text Color';
  if (key === 'tabNameTextColor') return 'Tab Name Text Color';
  if (key === 'tabDescTextColor') return 'Tab Description Text Color';
  if (key === 'tabBgColor') return 'Tab Background Color';
  if (key === 'tabTextColor') return 'Tab Text Color';
  if (key === 'activeTabBgColor') return 'Active Tab Background Color';
  if (key === 'activeTabTextColor') return 'Active Tab Text Color';
  if (key === 'inactiveTabBgColor') return 'Inactive Tab Background Color';
  if (key === 'inactiveTabTextColor') return 'Inactive Tab Text Color';
  if (key === 'contentTextColor') return 'Description Text Color';
  if (key === 'cardBgColor') return 'Card Background Color';
  if (key === 'cardGradientFrom') return 'Card Gradient Start Color';
  if (key === 'cardGradientTo') return 'Card Gradient End Color';
  if (key === 'contentBoxBgColor') return 'Content Box Background Color';
  if (key === 'contentPanelBgColor') return 'Content Panel Background Color';
  if (key === 'slideTitleTextColor') return 'Slide Title Text Color';
  if (key === 'tabTitleTextColor') return 'Tab Title Text Color';
  if (key === 'pointTextColor') return 'Bullet Point Text Color';
  if (key === 'checkIconBgColor') return 'Check Icon Background Color';
  if (key === 'checkIconColor') return 'Check Icon Color';
  if (key === 'subtitleTextColor') return 'Subtitle Text Color';
  if (key === 'hubSubtitleTextColor') return 'Hub Subtitle Text Color';
  if (key === 'hubTitleTextColor') return 'Hub Title Text Color';
  if (key === 'hubBgColor') return 'Hub Background Color';
  if (key === 'hubBorderColor') return 'Hub Border Color';
  if (key === 'mobileHubGradientFrom') return 'Mobile Hub Gradient Start';
  if (key === 'mobileHubGradientTo') return 'Mobile Hub Gradient End';
  if (key === 'mobileHubSubtitleTextColor') return 'Mobile Hub Subtitle Text Color';
  if (key === 'mobileHubTitleTextColor') return 'Mobile Hub Title Text Color';
  if (key === 'cardTitleTextColor') return 'Card Title Text Color';
  if (key === 'cardDescriptionTextColor') return 'Card Description Text Color';
  if (key === 'cardIconBgColor') return 'Card Icon Background Color';
  if (key === 'cardIconBorderColor') return 'Card Icon Border Color';
  if (key === 'cardAccentFrom') return 'Card Accent Gradient Start';
  if (key === 'cardAccentVia') return 'Card Accent Gradient Middle';
  if (key === 'cardAccentTo') return 'Card Accent Gradient End';
  if (key === 'connectorLineColor') return 'Connector Line Color';
  if (key === 'connectorDotColor') return 'Connector Dot Color';
  if (key === 'connectorDotStrokeColor') return 'Connector Dot Stroke Color';
  if (key === 'activeTabBorderColor') return 'Selected Tab Bottom Border Color';
  if (key === 'pointHoverBorderColor') return 'Point Hover Border Color';
  if (key === 'pointHoverBgColor') return 'Point Hover Background Color';
  if (key === 'pointArrowColor') return 'Point Arrow Icon Color';
  if (key === 'testimonialTitleColor') return 'Testimonial Title Color';
  if (key === 'boldTextColor') return 'Bold Text Color';
  if (key === 'circleBgColor') return 'Icon Circle Background Color';
  if (key === 'circleIconColor') return 'Icon Circle Icon Color';
  if (key === 'borderColor') return 'Border Color';
  if (key === 'sectionBorderColor') return 'Section Border Color';
  if (key === 'badgeIconColor') return 'Badge Icon Color';
  if (key === 'badgeLineColor') return 'Badge Line Color';
  if (key === 'tagTextColor') return 'Tag / Subtitle Text Color';
  if (key === 'cardHoverBorderColor') return 'Card Hover Border Color';
  if (key === 'cardHoverBgFrom') return 'Card Hover Gradient Start Color';
  if (key === 'cardHoverBgVia') return 'Card Hover Gradient Middle Color';
  if (key === 'cardHoverBgTo') return 'Card Hover Gradient End Color';
  if (key === 'cardHoverTextColor') return 'Card Hover Text Color';
  if (key === 'cardTextColor') return 'Card Text Color';
  if (key === 'visionAccentColor') return 'Vision Accent Color';
  if (key === 'missionAccentColor') return 'Mission Accent Color';
  if (key === 'visionCheckColor') return 'Vision Check / Icon Color';
  if (key === 'missionCheckColor') return 'Mission Check / Icon Color';
  if (key === 'iconOuterBgFrom') return 'Icon Outer Gradient Start Color';
  if (key === 'iconOuterBgTo') return 'Icon Outer Gradient End Color';
  if (key === 'iconInnerBgColor') return 'Icon Inner Background Color';
  if (key === 'bgGradientFrom') return 'Background Gradient Start Color';
  if (key === 'bgGradientVia') return 'Background Gradient Middle Color';
  if (key === 'bgGradientTo') return 'Background Gradient End Color';
  if (key === 'dividerColor') return 'Divider Color';
  if (key === 'leftTitleTextColor') return 'Left Title Text Color';
  if (key === 'leftItemBgColor') return 'Left Item Background Color';
  if (key === 'leftItemTextColor') return 'Left Item Text Color';
  if (key === 'leftIconBgColor') return 'Left Icon Background Color';
  if (key === 'leftIconColor') return 'Left Icon Color';
  if (key === 'rightTitleTextColor') return 'Right Title Text Color';
  if (key === 'rightItemBgColor') return 'Right Item Background Color';
  if (key === 'rightItemTextColor') return 'Right Item Text Color';
  if (key === 'rightIconBgColor') return 'Right Icon Background Color';
  if (key === 'rightIconColor') return 'Right Icon Color';
  if (key === 'arrowBgColor') return 'Arrow Background Color';
  if (key === 'arrowHoverBgColor') return 'Arrow Hover Background Color';
  if (key === 'arrowTextColor') return 'Arrow Text Color';
  if (key === 'arrowHoverTextColor') return 'Arrow Hover Text Color';
  if (key === 'dotActiveColor') return 'Active Dot Color';
  if (key === 'dotInactiveColor') return 'Inactive Dot Color';
  if (key === 'dateColor') return 'Date Color';
  if (key === 'contact') return 'Contact (Email/Phone No.)';
  if (key === 'qutation' || key === 'quotation') return 'Question';
  if (key === 'tag1BgColor') return 'Tag 1 Background Color';
  if (key === 'tag1TextColor') return 'Tag 1 Text Color';
  if (key === 'tag1Text') return 'Tag 1 Text';
  if (key === 'tag2BgColor') return 'Tag 2 Background Color';
  if (key === 'tag2TextColor') return 'Tag 2 Text Color';
  if (key === 'tag2Text') return 'Tag 2 Text';
  if (key === 'buttonArrowColor') return 'Button Arrow Color';
  if (key === 'titleText') return 'Title';
  if (key === 'titleTextColor') return 'Title Text Color';
  if (key === 'badgeText') return 'Badge';
  if (key === 'descriptionTextColor') return 'Description Text Color';
  if (key === 'aboutTitle') return 'About Title';
  if (key === 'aboutText') return 'About Text';
  if (key === 'formHeader') return 'Form Header';
  if (key === 'formSubheader') return 'Form Sub Header';
  if (key === 'badgeIcon') return 'Badge Icon Upload';
  if (key === 'button1BgColor') return 'Button 1 Background Color';
  if (key === 'button1BorderColor') return 'Button 1 Border Color';
  if (key === 'button1Text') return 'Button 1 Text';
  if (key === 'button1TextColor') return 'Button 1 Text Color';
  if (key === 'button1Url') return 'Button 1 URL';
  if (key === 'button2BgColor') return 'Button 2 Background Color';
  if (key === 'button2BorderColor') return 'Button 2 Border Color';
  if (key === 'button2Text') return 'Button 2 Text';
  if (key === 'button2TextColor') return 'Button 2 Text Color';
  if (key === 'button2Url') return 'Button 2 URL';
  if (key === 'mediaUrl') return 'Thumbnail Upload';
  if (key === 'videoUrl') return 'Media Upload';
  if (key === 'buttonBgColor') return 'Button Background Color';
  if (key === 'badge') return 'Badge';
  if (key === 'primaryTitleColor' || key === 'titlePrimaryColor') return 'Title Primary Color';
  if (key === 'secondaryTitleColor' || key === 'titleSecondaryColor') return 'Secondary Title Color';
  if (key === 'visionIcon') return 'Vision Icon Upload';
  if (key === 'visionTitle') return 'Vision Title';
  if (key === 'visionDescription') return 'Vision Description';
  if (key === 'visionPoints') return 'Vision Points';
  if (key === 'missionIcon') return 'Mission Icon Upload';
  if (key === 'missionTitle') return 'Mission Title';
  if (key === 'missionDescription') return 'Mission Description';
  if (key === 'missionPoints') return 'Mission Points';
  if (key === 'tabs') return 'Category Tabs List';
  if (key === 'label') return 'Title';
  if (key === 'number') return 'Value';
  if (key === 'contentTitle') return 'Detail Title';
  if (key === 'contentDescription') return 'Detail Description';
  if (key === 'contentImage') return 'Detail Mockup Image';
  if (key === 'benefits') return 'Benefits Tags (Array)';
  if (key === 'buttonText') return 'Button Text';
  if (key === 'buttonUrl') return 'CTA URL';
  if (key === 'documentUrl') return 'Document Upload';
  if (key === 'redirectUrl') return 'Redirection Link';
  if (key === 'buttonFormType') return 'Button Form Action';
  if (key === 'button1FormType') return 'Button 1 Form Action';
  if (key === 'button2FormType') return 'Button 2 Form Action';
  if (key === 'ctaFormType') return 'CTA Form Action';
  if (key === 'phoneRequired' || key.endsWith('PhoneRequired')) return 'Phone number mandatory';
  if (key === 'primaryCtaFormType') return 'Primary CTA Form Action';
  if (key === 'secondaryCtaFormType') return 'Secondary CTA Form Action';
  if (key === 'whatWeGet') return 'What You Get';
  if (key === 'mobileNumber') return 'Mobile Number';
  if (key === 'contactTitle') return 'Contact Title';
  if (key === 'disclaimerText') return 'Disclaimer Text';
  if (key === 'note') return 'Note';
  if (key === 'sectionTitle') return 'Section Title';
  if (key.toLowerCase().endsWith('pdfurl') || key.toLowerCase().endsWith('pdf')) {
    const prefix = key.replace(/PdfUrl$|pdfUrl$|Pdf$|pdf$/, '');
    if (!prefix || prefix.toLowerCase() === 'cta') return 'CTA PDF Upload';
    return (
      prefix
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/[_-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()) + ' PDF Upload'
    );
  }
  if (key === 'tabTitle') return 'Tab Detail Title';

  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function humanLabel(
  key: string,
  options?: { sectionType?: string; keyPath?: string }
): string {
  if (options?.sectionType === 'quality-hero' && key === 'subtitle') {
    return 'Subtitle';
  }

  if (options?.sectionType === 'cta' && key === 'ctaText') {
    return 'Button Text';
  }

  if (options?.keyPath?.includes('challengePoints') || options?.keyPath?.includes('challenge_points')) {
    if (key === 'title') return 'Point Title';
    if (key === 'description') return 'Point Description';
  }

  if (options?.sectionType === 'ass-stats' && options?.keyPath?.includes('stats')) {
    if (key === 'value') return 'Value (e.g. 100%)';
    if (key === 'label' || key === 'description') return 'Description';
  }

  if (options?.sectionType === 'sticky-card') {
    if (key === 'image') return 'Image Upload';
    if (key === 'title') return 'Title';
    if (key === 'description') return 'Description';
    if (key === 'buttonText') return 'Button Text';
    if (key === 'documentUrl') return 'Document Upload';
    if (key === 'redirectUrl') return 'Redirection Link';
  }

  if (options?.sectionType === 'landing1-challenges' && options?.keyPath?.includes('challenges.')) {
    if (key === 'title') return 'Challenge Title';
    if (key === 'desc') return 'Challenge Description';
    if (key === 'icon' || key === 'iconType' || key === 'image') return 'Icon / Image Upload';
    if (key === 'solution') return 'Solution Tag';
  }

  if (options?.sectionType === 'landing1-showcase') {
    if (key === 'name') return 'Tab Name';
    if (key === 'title') return 'Tab Title';
    if (key === 'desc') return 'Tab Description';
    if (key === 'videoUrl' || key === 'youtubeUrl') return 'YouTube / Video Link';
    if (key === 'image' || key === 'mediaUrl') return 'Media / Video File Upload';
    if (key === 'primaryCtaText') return 'Tab CTA 1';
    if (key === 'primaryCtaUrl') return 'Tab CTA 1 URL';
    if (key === 'primaryCtaFormType') return 'Tab CTA 1 Form Action';
    if (key === 'secondaryCtaText') return 'Tab CTA 2';
    if (key === 'secondaryCtaUrl') return 'Tab CTA 2 URL';
    if (key === 'secondaryCtaFormType') return 'Tab CTA 2 Form Action';
  }

  if (options?.sectionType === 'landing2-carousel') {
    if (key === 'badge') return 'Tag';
    if (key === 'title') {
      if (options?.keyPath && options?.keyPath.includes('slides')) return 'Slide Title';
      return 'Section Title';
    }
    if (key === 'description') return 'Description';
    if (key === 'videoUrl' || key === 'youtubeUrl') return 'YouTube / Video Link';
    if (key === 'mediaUrl' || key === 'image') return 'Media / Video File Upload';
  }

  if (options?.sectionType === 'landing2-modules' && options?.keyPath?.includes('modules.')) {
    if (key === 'title') return 'Module Title';
    if (key === 'icon' || key === 'iconType' || key === 'image' || key === 'iconUrl') return 'Icon / Image Upload';
    if (key === 'href') return 'Link URL';
  }

  if (options?.sectionType === 'bi-tabs' && options?.keyPath?.includes('questions')) {
    if (key === 'text' || key === 'question') return 'Question Text';
    if (key === 'image') return 'Question Image Upload';
  }

  if (options?.sectionType === 'fmcg-tabs') {
    if (key === 'questions') return 'Quotations';
    if (options?.keyPath?.includes('questions')) {
      if (key === 'text' || key === 'question' || key === 'quotation') return 'Quotation Text';
      if (key === 'image') return 'Quotation Image Upload';
    }
  }

  if (options?.sectionType === 'fmcg-hero') {
    if (key === 'button2Text') return 'Button 2 Text';
    if (key === 'button2Url') return 'Button 2 URL';
    if (key === 'button2FormType') return 'Button 2 Form Action';
    if (key === 'button2BgColor') return 'Button 2 Background Color';
    if (key === 'button2HoverBgColor') return 'Button 2 Hover Background Color';
    if (key === 'button2BorderColor') return 'Button 2 Border Color';
    if (key === 'button2TextColor') return 'Button 2 Text Color';
    if (key === 'button2HoverTextColor') return 'Button 2 Hover Text Color';
  }

  if (options?.sectionType === 'europe-dark-showcase' && options?.keyPath?.includes('items.')) {
    if (key === 'badgeText') return 'Tag / Badge';
    if (key === 'title') return 'Item Title';
    if (key === 'description') return 'Item Description';
    if (key === 'primaryButtonText') return 'Primary Button Text';
    if (key === 'primaryButtonUrl') return 'Primary Button URL';
    if (key === 'primaryButtonFormType') return 'Primary Button Form Action';
    if (key === 'primaryButtonBgColor') return 'Primary Button BG Color';
    if (key === 'primaryButtonHoverBgColor') return 'Primary Button Hover BG Color';
    if (key === 'primaryButtonBorderColor') return 'Primary Button Border Color';
    if (key === 'primaryButtonTextColor') return 'Primary Button Text Color';
    if (key === 'primaryButtonHoverTextColor') return 'Primary Button Hover Text Color';
    if (key === 'secondaryButtonText') return 'Secondary Button Text';
    if (key === 'secondaryButtonUrl') return 'Secondary Button URL';
    if (key === 'secondaryButtonFormType') return 'Secondary Button Form Action';
    if (key === 'secondaryButtonBgColor') return 'Secondary Button BG Color';
    if (key === 'secondaryButtonHoverBgColor') return 'Secondary Button Hover BG Color';
    if (key === 'secondaryButtonBorderColor') return 'Secondary Button Border Color';
    if (key === 'secondaryButtonTextColor') return 'Secondary Button Text Color';
    if (key === 'secondaryButtonHoverTextColor') return 'Secondary Button Hover Text Color';
    if (key === 'image') return 'Showcase Image Upload';
  }

  if (options?.sectionType === 'bi-industry-services') {
    if (key === 'buttonBgColor') return 'Button Background Color';
    if (key === 'buttonTextColor') return 'Button Text Color';
    if (key === 'buttonHoverBgColor') return 'Button Hover Background Color';
    if (key === 'buttonHoverTextColor') return 'Button Hover Text Color';
  }

  if (options?.sectionType === 'uganda-insights') {
    if (key === 'tabName') return 'Tab Name';
    if (key === 'contentTitle') return 'Tab Title';
    if (key === 'body1') return 'Main Description / Paragraph 1';
    if (key === 'body2') return 'Sub Description / Paragraph 2';
    if (key === 'subsections') return 'Rich Text / Subsections';
    if (key === 'image') return 'Dashboard / Content Image Upload';
    if (key === 'ctaText') return 'Tab CTA Button Text';
    if (key === 'ctaUrl') return 'Tab CTA Button URL';
    if (key === 'ctaFormType') return 'Tab CTA Form Action';
  }

  if (options?.sectionType === 'landing2-capabilities') {
    if (key === 'name' || key === 'tabName') return 'Tab Name';
    if (key === 'image') return 'Tab Dashboard Image Upload';
  }

  if (options?.sectionType === 'landing2-industries' && options?.keyPath?.includes('industries.')) {
    if (key === 'name' || key === 'title') return 'Industry Name';
    if (key === 'image') return 'Industry Tile Image Upload';
  }

  if (options?.sectionType === 'landing1-works' && key === 'category') {
    return 'Category Name';
  }

  if (options?.sectionType === 'landing1-testimonials' && options?.keyPath?.includes('testimonials')) {
    if (key === 'name') return 'Name';
    if (key === 'companyName') return 'Company Name';
    if (key === 'designation') return 'Designation';
  }

  if (options?.sectionType === 'landing2-testimonials' && options?.keyPath?.includes('testimonials.')) {
    if (key === 'mediaUrl' || key === 'image' || key === 'videoUrl') return 'Image / Video Upload';
    if (key === 'quote') return 'Quote';
    if (key === 'role') return 'Role';
    if (key === 'author') return 'Designation / Author';
  }

  if (options?.sectionType === 'blog-detail-block') {
    if (key === 'category') return 'Topic';
    if (key === 'heroBgImage') return 'Banner Image Upload';
    if (key === 'bgColor') return 'Hero Background Color';
    if (key === 'gradientFrom') return 'Hero BG Gradient 1';
    if (key === 'gradientVia') return 'Hero BG Gradient 2';
    if (key === 'gradientTo') return 'Hero BG Gradient 3';
    if (key === 'heroTitle') return 'Blog Title';
    if (key === 'date') return 'Published Date';
    if (key === 'readTime') return 'Time Estimation (e.g. 3min read)';
    if (key === 'authorCardAvatar') return 'Author Image Upload';
    if (key === 'authorCardName') return 'Author Name';
    if (key === 'authorCardRole') return 'Designation';
    if (key === 'authorCardBio') return 'Author Description';
    if (key === 'contentSegments') return 'Content Segments (Dynamic)';
    if (key === 'conclusionParagraphs') return 'Conclusion Descriptions';
    if (key === 'calcTitle') return 'Form Heading';
    if (key === 'calcDisclaimer') return 'Form Content';
    if (key === 'calcButtonText') return 'Form Button Text';
    if (key === 'calcPoints') return 'Form Points';
    if (key === 'formButtonHoverBgColor') return 'Form Button Hover BG Color';
    if (key === 'formButtonHoverTextColor') return 'Form Button Hover Text Color';
  }

  if (options?.sectionType === 'why-ess' && key === 'points') {
    return 'Reasons';
  }

  if (options?.sectionType === 'retail-mobile-dashboard' && key === 'features') {
    return 'Points';
  }

  if (options?.sectionType === 'ass-functionalities') {
    if (!options?.keyPath || options.keyPath === key) {
      if (key === 'badgeIcon') return 'Badge Icon Upload';
      if (key === 'badgeText') return 'Badge Text';
      if (key === 'title') return 'Title';
      if (key === 'image') return 'Right Image Upload';
    }
    if (options?.keyPath?.includes('items')) {
      if (key === 'icon') return 'Icon Upload';
      if (key === 'text' || key === 'title') return 'Item Title';
    }
  }

  if (options?.sectionType === 'ass-enterprise' && options?.keyPath?.includes('cards')) {
    if (key === 'icon') return 'Icon Upload';
    if (key === 'title') return 'Title';
  }

  if (options?.sectionType === 'landing2-why-ess') {
    if (key === 'title') return 'Feature Title';
    if (key === 'description') return 'Feature Description';
    if (key === 'icon' || key === 'iconType' || key === 'image') return 'Icon / Image Upload';
  }

  if (options?.sectionType === 'landing2-footer-banner') {
    if (key === 'logo') return 'Company Logo Upload';
    if (key === 'navLinks') return 'Navigation Links Array';
    if (key === 'socialLinks') return 'Social Icons Array';
  }

  if (options?.sectionType === 'erp-features' && options?.keyPath?.includes('features.')) {
    if (key === 'title') return 'Tab Title';
    if (key === 'icon') return 'Tab Icon Upload';
    if (key === 'image') return 'Illustration / Mockup Image Upload';
    if (key === 'desc') return 'Description Line 1';
    if (key === 'desc2') return 'Description Line 2';
  }

  if (options?.sectionType === 'trusted-brands' || options?.keyPath?.includes('brands')) {
    if (key === 'image') return 'Brand Logo Upload';
  }

  const base = baseHumanLabel(key);
  const tag = getHeadingTagForField(key, options?.sectionType, options?.keyPath);
  if (!tag) return base;
  if (base.includes(`(${tag})`)) return base;
  return `${base} (${tag})`;
}

const IMAGE_PATTERNS = ['image', 'thumbnail', 'avatar', 'logo', 'ogimage', 'photo', 'banner', 'icon_url', 'icon_image', 'icon', 'media', 'video', 'pdf'];
const URL_PATTERNS = ['url', 'href', 'link'];
const RICHTEXT_PATTERNS = ['description', 'desc', 'body', 'content', 'html', 'paragraph', 'text', 'summary', 'excerpt', 'answer', 'quote'];
const TEXTAREA_PATTERNS = ['subtitle', 'subheading', 'note', 'message'];
const COLOR_PATTERN = /^#([0-9a-f]{3}){1,2}$/i;
const ICON_PATTERNS = ['icon'];

export function detectFieldType(
  key: string,
  value: JsonValue,
  sectionType?: string,
  keyPath?: string
): FieldType {
  if (['specs', 'columns', 'pills', 'badges', 'process', 'works', 'brands', 'projects', 'locations', 'services', 'reasons', 'images', 'leftFeatures', 'rightFeatures', 'metrics', 'models', 'countries', 'products', 'policies', 'employees'].includes(key)) return 'array';
  if (key === 'enableCta' || key === 'enableTitleGradientAnimation' || (key.startsWith('enable') && key.toLowerCase().includes('animation'))) return 'boolean';
  if (key === 'phoneRequired' || key.endsWith('PhoneRequired')) return 'boolean';
  if (value === null || value === undefined) return 'null';
  if (key.toLowerCase() === 'rating') return 'ratingSelect';
  if (typeof value === 'boolean') return 'boolean';
  if (typeof value === 'number') return 'number';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object') return 'object';

  if (typeof value === 'string') {
    const lower = key.toLowerCase();

    if (sectionType === 'fmcg-tabs' && (lower === 'text' || lower === 'question' || lower === 'quotation')) {
      return 'text';
    }

    if (sectionType === 'landing2-hero' && lower === 'text' && keyPath?.includes('badges')) {
      return 'text';
    }

    if (sectionType === 'landing1-works' && lower === 'date' && keyPath?.includes('works')) {
      return 'date';
    }

    if (lower.endsWith('formtype') || lower.includes('formtype')) {
      return 'formSelect';
    }

    if (lower.includes('color') || lower.includes('gradientstart') || lower.includes('gradientend') || lower.includes('gradientfrom') || lower.includes('gradientto')) {
      return 'color';
    }

    if (lower.includes('cta') && (lower.includes('text') || lower.includes('label') || lower.includes('title') || lower.includes('btn') || lower.includes('button'))) {
      return 'text';
    }
    if (lower === 'ctatext' || lower === 'ctalabel' || lower === 'ctatitle' || lower === 'buttontext' || lower === 'btntext' || lower.includes('buttontext') || lower.includes('btntext') || lower.includes('button1text') || lower.includes('button2text')) {
      return 'text';
    }

    if (sectionType === 'ass-functionalities' && keyPath && (keyPath.includes('items.') || keyPath.includes('items['))) {
      if (lower === 'text' || lower === 'title') {
        return 'text';
      }
    }

    if (sectionType === 'job-detail-hero') {
      return 'text';
    }

    if (sectionType === 'erp-hero' || sectionType === 'blog-list-block' || sectionType === 'case-study-list') {
      if (lower === 'title' || lower === 'titletext' || lower === 'heading' || lower === 'headingtext') return 'text';
      if (lower.includes('description') || lower.includes('desc') || lower === 'subheadingtext') return 'textarea';
    }

    if (sectionType === 'erp-transform') {
      if (lower === 'description' && (!keyPath || !keyPath.includes('items'))) return 'textarea';
    }

    if (sectionType === 'mfg-demand' || sectionType === 'fmcg-overview' || sectionType === 'roi-explanation' || sectionType === 'roi-formula' || sectionType === 'retail-why-erp') {
      if (lower === 'paragraph1' || lower === 'paragraph2' || lower.includes('paragraph')) return 'richtext';
    }

    if (lower.includes('paragraph') || lower.includes('paragraphs')) {
      return 'textarea';
    }

    if (sectionType === 'aom-workspace' && (lower === 'contenttitle' || lower === 'detailtitle' || lower === 'title')) {
      if (keyPath && (keyPath.includes('tabs.') || keyPath.includes('tabs['))) {
        return 'textarea';
      }
    }

    if (sectionType === 'oracle-apex-deliverables' && lower === 'text') {
      return 'text';
    }

    if (sectionType === 'uganda-insights') {
      if (lower === 'contenttitle' || lower === 'detailtitle') return 'text';
      if (lower === 'body1' || lower === 'body2') return 'textarea';
    }

    if (sectionType === 'not-found-hero' || sectionType === 'thank-you-hero') {
      if (lower === 'title' || lower === 'badgetext' || lower === 'codetext') return 'text';
      if (lower === 'description' || lower === 'desc') return 'textarea';
    }

    if (sectionType === 'not-found-links') {
      if (lower === 'title' || lower === 'description' || lower === 'desc') return 'text';
    }

    if (sectionType === 'landing2-testimonials' && lower === 'quote') {
      return 'text';
    }

    if (sectionType === 'oracle-partner' && (lower === 'text1' || lower === 'text3' || lower.startsWith('text'))) {
      return 'textarea';
    }

    if ((sectionType === 'bi-insights-list' || sectionType === 'bi-insights' || sectionType === 'bi-highlight-strip') && lower === 'text') {
      return 'textarea';
    }

    if ((sectionType === 'oracle-apex-intro' || sectionType?.startsWith('oracle-')) && (lower.includes('paragraph') || lower === 'paragraphs')) {
      return 'textarea';
    }

    if (sectionType === 'roi-usage' && lower === 'text') {
      return 'textarea';
    }

    // Section-level description only. Step descriptions stay textareas.
    if (
      sectionType === 'bi-business-impact' &&
      lower === 'description' &&
      (!keyPath || !keyPath.includes('steps'))
    ) {
      return 'richtext';
    }

    if ((sectionType?.startsWith('europe-') || sectionType?.startsWith('uganda-') || sectionType?.startsWith('landing2-') || sectionType === 'bi-hero' || sectionType?.startsWith('bi-') || sectionType?.startsWith('oracle-') || sectionType === 'roi-hero' || sectionType?.startsWith('roi-') || sectionType === 'rpa-capabilities' || sectionType === 'employee-spotlight-hero' || sectionType === 'mfg-hero' || sectionType === 'mfg-process' || sectionType === 'retail-hero' || sectionType === 'erp-value' || sectionType === 'erp-intro' || sectionType === 'erp-modules' || sectionType === 'erp-modules-grid' || sectionType === 'why-ess' || sectionType === 'sticky-card' || sectionType === 'sticky-floating-card' || sectionType?.includes('industr') || sectionType === 'hospital-tech-specs' || sectionType?.startsWith('staffing-') || sectionType?.startsWith('about-us-') || sectionType?.startsWith('contact-') || sectionType?.startsWith('judicial-') || sectionType?.startsWith('ass-') || sectionType?.startsWith('aom-') || sectionType?.startsWith('fmcg-') || sectionType?.startsWith('rpa-')) && (lower === 'description' || lower === 'desc' || lower === 'desc2' || lower.includes('description') || lower.includes('desc'))) {
      return 'textarea';
    }
    if (sectionType === 'ass-features-grid' && (lower === 'description' || lower === 'desc')) {
      return 'textarea';
    }
    if (sectionType === 'contact-form-faq' || lower === 'disclaimertext' || lower === 'disclaimer' || lower.includes('disclaimer')) {
      if (lower === 'disclaimertext' || lower === 'disclaimer' || lower.includes('disclaimer') || lower === 'answer') {
        return 'textarea';
      }
    }
    if (sectionType === 'contact-form-faq' && lower === 'answer') {
      return 'textarea';
    }
    if (sectionType === 'landing1-testimonials' && lower === 'quote') {
      return 'textarea';
    }
    if (
      sectionType === 'retail-operations' &&
      keyPath?.includes('operations') &&
      (lower === 'description' || lower === 'desc')
    ) {
      return 'textarea';
    }
    if (lower !== 'badgeicon' && (lower === 'badge' || lower === 'badgetext' || lower.includes('badge') || lower.includes('tag') || lower === 'tagtext' || lower === 'tagtext1' || lower === 'tagtext2' || lower === 'tagtext3' || lower === 'tag1text' || lower === 'tag2text' || lower === 'tag3text' || lower === 'tag')) {
      return 'text';
    }
    if (sectionType === 'oracle-hero' && (lower === 'badge' || lower === 'badgetext')) {
      return 'text';
    }
    if (lower === 'tabdesc') return 'text';
    if (sectionType === 'career-perks' || lower === 'perk' || lower === 'perks' || key.toLowerCase().includes('perk')) {
      if (lower === 'text' || lower === 'description' || lower === 'desc' || lower === 'name') {
        return 'textarea';
      }
    }
    if (sectionType?.startsWith('landing1-') && (lower === 'desc' || lower === 'description')) {
      return 'textarea';
    }
    if ((lower === 'topic' || lower === 'category') && sectionType !== 'landing1-works') return 'topicSelect';
    if (lower === 'industry' || lower === 'industries') return 'industrySelect';
    if (lower === 'badgeicon' || (sectionType === 'ass-functionalities' && lower === 'icon')) return 'image';
    if (lower === 'icon' && (sectionType === 'bi-highlight-strip' || sectionType === 'landing1-cta' || sectionType === 'bi-business-impact' || sectionType === 'rpa-overview' || sectionType === 'rpa-capabilities' || sectionType === 'rpa-industries' || sectionType === 'erp-features' || value.startsWith('/') || value.includes('.') || value.includes('://'))) return 'image';
    if (IMAGE_PATTERNS.some((p) => lower.includes(p)) && !lower.endsWith('alt')) return 'image';
    if (
      lower === 'color' ||
      lower.endsWith('color') ||
      lower.startsWith('color') ||
      lower.includes('accent') ||
      lower.includes('gradient') ||
      lower.endsWith('bgfrom') ||
      lower.endsWith('bgvia') ||
      lower.endsWith('bgto') ||
      lower.includes('hoverbg')
    ) {
      return 'color';
    }
    if (COLOR_PATTERN.test(value)) return 'color';
    if (URL_PATTERNS.some((p) => lower === p || lower.endsWith(p.charAt(0).toUpperCase() + p.slice(1)) || lower.endsWith('_' + p))) return 'url';
    if (ICON_PATTERNS.some((p) => lower === p) && value.length < 50) return 'icon';
    if (lower === 'countrycode' || lower === 'country_code') return 'countryCode';

    if (RICHTEXT_PATTERNS.some((p) => lower.includes(p))) return 'richtext';
    if (TEXTAREA_PATTERNS.some((p) => lower.includes(p))) return 'textarea';
    if (value.length > 120) return 'textarea';

    return 'text';
  }

  return 'text';
}

export function setNestedValue(obj: Record<string, unknown>, path: string, value: unknown): Record<string, unknown> {
  const copy = structuredClone(obj);
  const keys = path.split(/\.|\[(\d+)\]/).filter(Boolean);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = copy;

  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    const isIdx = /^\d+$/.test(k);
    if (isIdx) {
      current = current[Number(k)];
    } else {
      if (!(k in current) || typeof current[k] !== 'object' || current[k] === null) {
        current[k] = /^\d+$/.test(keys[i + 1] ?? '') ? [] : {};
      }
      current = current[k];
    }
  }

  const lastKey = keys[keys.length - 1];
  if (/^\d+$/.test(lastKey)) {
    current[Number(lastKey)] = value;
  } else {
    current[lastKey] = value;
  }

  return copy;
}

function isColorLikeFieldKey(key: string): boolean {
  const lower = key.toLowerCase();
  return (
    lower.endsWith('color') ||
    lower.includes('gradient') ||
    lower.endsWith('from') ||
    lower.endsWith('via') ||
    lower.endsWith('to')
  );
}

export function mergeSchemaWithContent(
  schema: Record<string, JsonValue> | undefined,
  content: Record<string, JsonValue>
): Record<string, JsonValue> {
  if (!schema) return content;

  const merged: Record<string, JsonValue> = {};
  const allKeys = new Set([...Object.keys(schema), ...Object.keys(content)]);

  for (const key of allKeys) {
    if (key in content) {
      const contentVal = content[key];
      // Empty color fields should fall back to schema defaults so admin Clear/default
      // matches what the frontend uses (not a blank or #ffffff placeholder).
      if (
        isColorLikeFieldKey(key) &&
        (contentVal === '' || contentVal === null || contentVal === undefined) &&
        key in schema &&
        typeof schema[key] === 'string' &&
        (schema[key] as string).trim() !== ''
      ) {
        merged[key] = schema[key];
      } else {
        merged[key] = contentVal;
      }
    } else if (key in schema) {
      merged[key] = schema[key];
    }
  }

  // Normalize ass-stats stats items so existing saved JSON gets label & description fields
  if (Array.isArray(merged.stats)) {
    merged.stats = (merged.stats as any[]).map((item: any) => {
      if (typeof item === 'object' && item !== null) {
        return {
          value: item.value ?? '',
          label: item.label ?? item.description ?? '',
          description: item.description ?? item.label ?? '',
        };
      }
      return item;
    });
  }

  return merged;
}

export function createEmptyFromTemplate(template: JsonValue): JsonValue {
  if (template === null || template === undefined) return null;
  if (typeof template === 'string') return '';
  if (typeof template === 'number') return 0;
  if (typeof template === 'boolean') return false;
  if (Array.isArray(template)) return [];
  if (typeof template === 'object') {
    const obj: Record<string, JsonValue> = {};
    for (const [k, v] of Object.entries(template)) {
      obj[k] = createEmptyFromTemplate(v as JsonValue);
    }
    return obj;
  }
  return null;
}
