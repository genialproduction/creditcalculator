const pricingSource = 'Higgsfield public pricing, checked 2026-06-14';

export const planPresets = [
  {
    id: 'pro-monthly',
    name: 'Pro monthly',
    credits: 600,
    priceUsd: 29,
    billingLabel: '$29/mo',
    source: pricingSource,
  },
  {
    id: 'pro-annual',
    name: 'Pro annual',
    credits: 600,
    priceUsd: 29,
    billingLabel: '$29/mo, billed annually',
    source: pricingSource,
  },
  {
    id: 'ultimate-monthly',
    name: 'Ultimate monthly',
    credits: 1200,
    priceUsd: 49,
    billingLabel: '$49/mo',
    source: pricingSource,
  },
  {
    id: 'ultimate-annual',
    name: 'Ultimate annual',
    credits: 1200,
    priceUsd: 49,
    billingLabel: '$49/mo, billed annually',
    source: pricingSource,
  },
  {
    id: 'creator-monthly',
    name: 'Creator monthly',
    credits: 6000,
    priceUsd: 250,
    billingLabel: '$250/mo',
    source: pricingSource,
  },
  {
    id: 'creator-annual',
    name: 'Creator annual',
    credits: 6000,
    priceUsd: 249,
    billingLabel: '$249/mo, billed annually',
    source: pricingSource,
  },
  {
    id: 'team-monthly',
    name: 'Team monthly',
    credits: 3000,
    priceUsd: 71.2,
    billingLabel: '$71.20/mo, 2 seats',
    source: pricingSource,
  },
  {
    id: 'team-annual',
    name: 'Team annual',
    credits: 3000,
    priceUsd: 62.3,
    billingLabel: '$62.30/mo, billed annually, 2 seats',
    source: pricingSource,
  },
];

function videoVariant(id, label, creditsPerUnit, billingSeconds, options = {}) {
  return {
    id,
    label,
    creditsPerUnit,
    billingSeconds,
    pricingLabel: options.pricingLabel || label,
    resolution: options.resolution,
    audio: options.audio,
    mode: options.mode,
    quality: options.quality,
  };
}

function videoModel(id, name, maxGenerationSeconds, durationRange, variants, note) {
  return {
    id,
    name,
    maxGenerationSeconds,
    durationRange,
    variants,
    note: note || `Official pricing rows: ${variants.map((variant) => `${variant.pricingLabel} (${variant.creditsPerUnit} credits/${variant.billingSeconds}s)`).join(', ')}. Model range: ${durationRange}.`,
  };
}

export const videoModels = [
  videoModel('seedance-20', 'Seedance 2.0', 15, '4s-15s', [
    videoVariant('standard-480', 'Standard 480p', 30, 5, { mode: 'Standard', resolution: '480p', quality: 'High Bitrate', pricingLabel: 'Seedance 2.0 Standard 480p, no discount' }),
    videoVariant('standard-720', 'Standard 720p', 30, 5, { mode: 'Standard', resolution: '720p', quality: 'High Bitrate', pricingLabel: 'Seedance 2.0 Standard 720p, no discount' }),
    videoVariant('standard-1080', 'Standard 1080p', 60, 5, { mode: 'Standard', resolution: '1080p', quality: 'High Bitrate', pricingLabel: 'Seedance 2.0 Standard 1080p, no discount' }),
    videoVariant('fast-720', 'Fast 720p', 17, 5, { mode: 'Fast', resolution: '720p', pricingLabel: 'Seedance 2.0 Fast 720p' }),
  ], 'Seedance 2.0 Standard uses the no-discount/original job-set prices: 480p 30 credits/5s, 720p 30 credits/5s, 1080p 60 credits/5s. Fast 720p remains from the public compare table at 17 credits/5s. Model range: 4s-15s.'),
  videoModel('kling-3', 'Kling 3.0', 15, '3s-15s', [
    videoVariant('720p', '720p', 7, 5, { resolution: '720p', pricingLabel: 'Kling 3.0 720p' }),
    videoVariant('1080p', '1080p', 8, 5, { resolution: '1080p', pricingLabel: 'Kling 3.0 1080p' }),
  ], 'Official public pricing splits Kling 3.0 by resolution: 720p is 7 credits/5s and 1080p is 8 credits/5s. The public pricing table does not expose a separate sound multiplier for Kling 3.0. Model range: 3s-15s.'),
  videoModel('kling-omni-3', 'Kling Omni 3', 15, '3s-15s', [
    videoVariant('image-720', 'Image Reference 720p', 5, 5, { mode: 'Image Reference', resolution: '720p', pricingLabel: 'Kling Omni 3 Image Reference 720p' }),
    videoVariant('image-1080', 'Image Reference 1080p', 7, 5, { mode: 'Image Reference', resolution: '1080p', pricingLabel: 'Kling Omni 3 Image Reference 1080p' }),
    videoVariant('flf-720', 'FLF 720p', 5, 5, { mode: 'FLF', resolution: '720p', pricingLabel: 'Kling Omni 3 FLF 720p' }),
    videoVariant('flf-1080', 'FLF 1080p', 6, 5, { mode: 'FLF', resolution: '1080p', pricingLabel: 'Kling Omni 3 FLF 1080p' }),
  ]),
  videoModel('grok-video', 'Grok Video', 15, '1s-15s', [
    videoVariant('generate', 'Generate', 7, 5, { mode: 'Generate', pricingLabel: 'Grok Video' }),
    videoVariant('edit', 'Edit', 10, 5, { mode: 'Edit', pricingLabel: 'Grok Video Edit' }),
  ]),
  videoModel('kling-26-motion', 'Kling 2.6 Motion Control', 10, '5s-10s', [
    videoVariant('720p', '720p', 5, 5, { resolution: '720p', pricingLabel: 'Kling 2.6 Motion Control 720p' }),
    videoVariant('1080p', '1080p', 7, 5, { resolution: '1080p', pricingLabel: 'Kling 2.6 Motion Control 1080p' }),
  ]),
  videoModel('kling-omni-1', 'Kling Omni 1', 10, '5s-10s', [
    videoVariant('720p', '720p', 7, 5, { resolution: '720p', pricingLabel: 'Kling Omni 1 720p' }),
    videoVariant('1080p', '1080p', 10, 5, { resolution: '1080p', pricingLabel: 'Kling Omni 1 1080p' }),
  ]),
  videoModel('kling-26', 'Kling 2.6', 10, '5s-10s', [
    videoVariant('sound', 'Cu sunet', 10, 5, { audio: 'Cu sunet', pricingLabel: 'Kling 2.6 with sound' }),
    videoVariant('no-sound', 'Fara sunet', 5, 5, { audio: 'Fara sunet', pricingLabel: 'Kling 2.6 without sound' }),
  ]),
  videoModel('wan-26', 'Wan 2.6', 15, '5s-15s', [
    videoVariant('480p', '480p', 7, 5, { resolution: '480p', pricingLabel: 'Wan 2.6 480p' }),
    videoVariant('720p', '720p', 13, 5, { resolution: '720p', pricingLabel: 'Wan 2.6 720p' }),
    videoVariant('1080p', '1080p', 20, 5, { resolution: '1080p', pricingLabel: 'Wan 2.6 1080p' }),
  ]),
  videoModel('seedance-15', 'Seedance 1.5', 12, '4s-12s', [
    videoVariant('480p', '480p', 1, 5, { resolution: '480p', pricingLabel: 'Seedance 1.5 480p' }),
    videoVariant('720p', '720p', 3, 5, { resolution: '720p', pricingLabel: 'Seedance 1.5 720p' }),
    videoVariant('1080p', '1080p', 7, 5, { resolution: '1080p', pricingLabel: 'Seedance 1.5 1080p' }),
  ]),
  videoModel('higgsfield-dop', 'Higgsfield DoP', 5, '3s-5s', [
    videoVariant('lite-720', 'Lite 720p', 3, 3, { mode: 'Lite', resolution: '720p', pricingLabel: 'Higgsfield DoP Lite 720p' }),
    videoVariant('standard-720', 'Standard 720p', 7, 3, { mode: 'Standard', resolution: '720p', pricingLabel: 'Higgsfield DoP Standard 720p' }),
    videoVariant('turbo-720', 'Turbo 720p', 5, 3, { mode: 'Turbo', resolution: '720p', pricingLabel: 'Higgsfield DoP Turbo 720p' }),
  ]),
  videoModel('sora-2', 'Sora 2', 12, '4s-12s', [
    videoVariant('base-720', 'Base 720p', 10, 4, { quality: 'Base', resolution: '720p', pricingLabel: 'Sora 2 720p' }),
    videoVariant('pro-720', 'Pro 720p', 30, 4, { quality: 'Pro', resolution: '720p', pricingLabel: 'Sora 2 Pro 720p' }),
    videoVariant('pro-1080', 'Pro 1080p', 50, 4, { quality: 'Pro', resolution: '1080p', pricingLabel: 'Sora 2 Pro 1080p' }),
    videoVariant('max-720', 'Max 720p', 14, 4, { quality: 'Max', resolution: '720p', pricingLabel: 'Sora 2 Max 720p' }),
    videoVariant('max-1080', 'Max 1080p', 34, 4, { quality: 'Max', resolution: '1080p', pricingLabel: 'Sora 2 Max 1080p' }),
    videoVariant('pro-max-720', 'Pro Max 720p', 34, 4, { quality: 'Pro Max', resolution: '720p', pricingLabel: 'Sora 2 Pro Max 720p' }),
    videoVariant('pro-max-1080', 'Pro Max 1080p', 54, 4, { quality: 'Pro Max', resolution: '1080p', pricingLabel: 'Sora 2 Pro Max 1080p' }),
  ]),
  videoModel('veo-31', 'Google Veo 3.1', 8, '4s-8s', [
    videoVariant('fast-720', 'Fast 720p', 11, 4, { mode: 'Fast', resolution: '720p', pricingLabel: 'Google Veo 3.1 Fast 720p' }),
    videoVariant('fast-1080', 'Fast 1080p', 11, 4, { mode: 'Fast', resolution: '1080p', pricingLabel: 'Google Veo 3.1 Fast 1080p' }),
    videoVariant('standard-720', 'Standard 720p', 29, 4, { mode: 'Standard', resolution: '720p', pricingLabel: 'Google Veo 3.1 720p' }),
    videoVariant('standard-1080', 'Standard 1080p', 29, 4, { mode: 'Standard', resolution: '1080p', pricingLabel: 'Google Veo 3.1 1080p' }),
  ]),
  videoModel('veo-3', 'Google Veo 3', 8, '8s', [
    videoVariant('fast-720', 'Fast 720p', 22, 8, { mode: 'Fast', resolution: '720p', pricingLabel: 'Google Veo 3 Fast 720p' }),
    videoVariant('standard-720', 'Standard 720p', 58, 8, { mode: 'Standard', resolution: '720p', pricingLabel: 'Google Veo 3 720p' }),
  ]),
  videoModel('kling-25-turbo', 'Kling 2.5 Turbo', 10, '5s-10s', [
    videoVariant('720p', '720p', 4, 5, { resolution: '720p', pricingLabel: 'Kling 2.5 Turbo 720p' }),
    videoVariant('1080p', '1080p', 6, 5, { resolution: '1080p', pricingLabel: 'Kling 2.5 Turbo 1080p' }),
  ]),
  videoModel('kling-21', 'Kling 2.1', 10, '5s-10s', [
    videoVariant('standard-720', 'Standard 720p', 5, 5, { quality: 'Standard', resolution: '720p', pricingLabel: 'Kling 2.1 720p' }),
    videoVariant('standard-1080', 'Standard 1080p', 10, 5, { quality: 'Standard', resolution: '1080p', pricingLabel: 'Kling 2.1 1080p' }),
    videoVariant('master-1080', 'Master 1080p', 25, 5, { quality: 'Master', resolution: '1080p', pricingLabel: 'Kling 2.1 Master 1080p' }),
  ]),
  videoModel('wan-22', 'Wan 2.2', 10, '5s-10s', [
    videoVariant('fast-720', 'Fast 720p', 5, 5, { mode: 'Fast', resolution: '720p', pricingLabel: 'Wan 2.2 Fast 720p' }),
    videoVariant('standard-720', 'Standard 720p', 7, 5, { mode: 'Standard', resolution: '720p', pricingLabel: 'Wan 2.2 720p' }),
  ]),
  videoModel('wan-25', 'Wan 2.5', 10, '5s-10s', [
    videoVariant('fast-720', 'Fast 720p', 9, 5, { mode: 'Fast', resolution: '720p', pricingLabel: 'Wan 2.5 Fast 720p' }),
    videoVariant('fast-1080', 'Fast 1080p', 13, 5, { mode: 'Fast', resolution: '1080p', pricingLabel: 'Wan 2.5 Fast 1080p' }),
    videoVariant('standard-480', 'Standard 480p', 7, 5, { mode: 'Standard', resolution: '480p', pricingLabel: 'Wan 2.5 480p' }),
    videoVariant('standard-720', 'Standard 720p', 13, 5, { mode: 'Standard', resolution: '720p', pricingLabel: 'Wan 2.5 720p' }),
    videoVariant('standard-1080', 'Standard 1080p', 20, 5, { mode: 'Standard', resolution: '1080p', pricingLabel: 'Wan 2.5 1080p' }),
  ]),
  videoModel('minimax-23', 'Minimax Hailuo 2.3', 10, '6s-10s', [
    videoVariant('fast-768', 'Fast 768p', 4, 6, { mode: 'Fast', resolution: '768p', pricingLabel: 'Minimax Hailuo 2.3 Fast 768p' }),
    videoVariant('fast-1080', 'Fast 1080p', 7, 6, { mode: 'Fast', resolution: '1080p', pricingLabel: 'Minimax Hailuo 2.3 Fast 1080p' }),
    videoVariant('standard-768', 'Standard 768p', 6, 6, { mode: 'Standard', resolution: '768p', pricingLabel: 'Minimax Hailuo 2.3 768p' }),
    videoVariant('standard-1080', 'Standard 1080p', 10, 6, { mode: 'Standard', resolution: '1080p', pricingLabel: 'Minimax Hailuo 2.3 1080p' }),
  ]),
  videoModel('minimax-02', 'Minimax Hailuo 02', 10, '6s-10s', [
    videoVariant('fast-512', 'Fast 512p', 3, 6, { mode: 'Fast', resolution: '512p', pricingLabel: 'Minimax Hailuo 02 Fast 512p' }),
    videoVariant('standard-768', 'Standard 768p', 6, 6, { mode: 'Standard', resolution: '768p', pricingLabel: 'Minimax Hailuo 02 768p' }),
    videoVariant('standard-1080', 'Standard 1080p', 10, 6, { mode: 'Standard', resolution: '1080p', pricingLabel: 'Minimax Hailuo 02 1080p' }),
  ]),
  videoModel('seedance-pro', 'Seedance Pro', 10, '5s-10s', [
    videoVariant('fast-720', 'Fast 720p', 4, 5, { mode: 'Fast', resolution: '720p', pricingLabel: 'Seedance Pro Fast 720p' }),
    videoVariant('fast-1080', 'Fast 1080p', 9, 5, { mode: 'Fast', resolution: '1080p', pricingLabel: 'Seedance Pro Fast 1080p' }),
    videoVariant('standard-480', 'Standard 480p', 4, 5, { mode: 'Standard', resolution: '480p', pricingLabel: 'Seedance Pro 480p' }),
    videoVariant('standard-720', 'Standard 720p', 8, 5, { mode: 'Standard', resolution: '720p', pricingLabel: 'Seedance Pro 720p' }),
    videoVariant('standard-1080', 'Standard 1080p', 18, 5, { mode: 'Standard', resolution: '1080p', pricingLabel: 'Seedance Pro 1080p' }),
  ]),
];

function imageVariant(id, label, creditsPerImage, options = {}) {
  return {
    id,
    label,
    creditsPerImage,
    pricingLabel: options.pricingLabel || label,
    resolution: options.resolution,
    quality: options.quality,
    mode: options.mode,
  };
}

function imageModel(id, name, variants, note) {
  return {
    id,
    name,
    variants,
    note: note || `Official pricing rows: ${variants.map((variant) => `${variant.pricingLabel} (${variant.creditsPerImage} credits/image)`).join(', ')}.`,
  };
}

export const imageModels = [
  imageModel('gpt-image-2', 'GPT Image 2', [
    imageVariant('low-1k', 'Low 1K', 0.5, { quality: 'Low', resolution: '1K', pricingLabel: 'GPT Image 2 Low 1K' }),
    imageVariant('low-2k', 'Low 2K', 0.75, { quality: 'Low', resolution: '2K', pricingLabel: 'GPT Image 2 Low 2K' }),
    imageVariant('low-4k', 'Low 4K', 1, { quality: 'Low', resolution: '4K', pricingLabel: 'GPT Image 2 Low 4K' }),
    imageVariant('mid-1k', 'Mid 1K', 2, { quality: 'Mid', resolution: '1K', pricingLabel: 'GPT Image 2 Mid 1K' }),
    imageVariant('mid-2k', 'Mid 2K', 3, { quality: 'Mid', resolution: '2K', pricingLabel: 'GPT Image 2 Mid 2K' }),
    imageVariant('mid-4k', 'Mid 4K', 6, { quality: 'Mid', resolution: '4K', pricingLabel: 'GPT Image 2 Mid 4K' }),
    imageVariant('high-1k', 'High 1K', 4, { quality: 'High', resolution: '1K', pricingLabel: 'GPT Image 2 High 1K' }),
    imageVariant('high-2k', 'High 2K', 7, { quality: 'High', resolution: '2K', pricingLabel: 'GPT Image 2 High 2K' }),
    imageVariant('high-4k', 'High 4K', 12, { quality: 'High', resolution: '4K', pricingLabel: 'GPT Image 2 High 4K' }),
  ], 'GPT Image 2 prices are from the provided Higgsfield UI screenshots: quality and resolution both affect credits/image.'),
  imageModel('nano-banana', 'Nano Banana', [
    imageVariant('standard', 'Standard', 1, { quality: 'Standard', pricingLabel: 'Nano Banana' }),
    imageVariant('banana-2', 'Nano Banana 2', 2, { quality: 'Nano Banana 2', pricingLabel: 'Nano Banana 2' }),
    imageVariant('pro', 'Pro', 2, { quality: 'Pro', pricingLabel: 'Nano Banana Pro' }),
  ]),
  imageModel('gpt-image', 'GPT Image', [
    imageVariant('standard', 'Public pricing', 1, { quality: 'Public pricing', pricingLabel: 'GPT Image' }),
  ], 'GPT Image is listed in the public pricing table as a flat 1 credit/image. The public pricing table does not expose separate resolution or quality multipliers.'),
  imageModel('seedream', 'Seedream', [
    imageVariant('standard', 'Public pricing', 1, { quality: 'Public pricing', pricingLabel: 'Seedream' }),
  ]),
  imageModel('flux-2', 'FLUX.2', [
    imageVariant('pro', 'Pro', 1, { quality: 'Pro', pricingLabel: 'FLUX.2 Pro' }),
    imageVariant('flex', 'Flex', 3, { quality: 'Flex', pricingLabel: 'FLUX.2 Flex' }),
    imageVariant('max', 'Max', 4, { quality: 'Max', pricingLabel: 'FLUX.2 Max' }),
  ]),
  imageModel('higgsfield-soul', 'Higgsfield Soul', [
    imageVariant('soul-2', 'Soul 2.0', 0.12, { quality: 'Soul 2.0', pricingLabel: 'Higgsfield Soul 2.0' }),
    imageVariant('soul', 'Soul', 0.25, { quality: 'Soul', pricingLabel: 'Higgsfield Soul' }),
    imageVariant('inpaint', 'Soul Inpaint', 0.25, { mode: 'Inpaint', quality: 'Soul', pricingLabel: 'Soul Inpaint' }),
  ]),
  imageModel('product-placement', 'Product Placement', [
    imageVariant('standard', 'Product Placement', 0.25, { mode: 'Product Placement', pricingLabel: 'Product Placement' }),
    imageVariant('banana-placement', 'Banana Placement', 1, { mode: 'Banana Placement', pricingLabel: 'Banana Placement' }),
  ]),
  imageModel('recraft-v41', 'Recraft V4.1', [
    imageVariant('standard-1k', 'Standard 1k', 1.25, { quality: 'Standard', resolution: '1k', pricingLabel: 'Recraft V4.1 Standard 1k' }),
    imageVariant('standard-2k', 'Standard 2k', 8, { quality: 'Standard', resolution: '2k', pricingLabel: 'Recraft V4.1 Standard 2k' }),
    imageVariant('utility-1k', 'Utility 1k', 1.25, { quality: 'Utility', resolution: '1k', pricingLabel: 'Recraft V4.1 Utility 1k' }),
    imageVariant('utility-2k', 'Utility 2k', 8, { quality: 'Utility', resolution: '2k', pricingLabel: 'Recraft V4.1 Utility 2k' }),
    imageVariant('vector-1k', 'Vector 1k', 2.5, { quality: 'Vector', resolution: '1k', pricingLabel: 'Recraft V4.1 Vector 1k' }),
    imageVariant('vector-2k', 'Vector 2k', 10, { quality: 'Vector', resolution: '2k', pricingLabel: 'Recraft V4.1 Vector 2k' }),
    imageVariant('utility-vector-1k', 'Utility Vector 1k', 2.5, { quality: 'Utility Vector', resolution: '1k', pricingLabel: 'Recraft V4.1 Utility Vector 1k' }),
    imageVariant('utility-vector-2k', 'Utility Vector 2k', 10, { quality: 'Utility Vector', resolution: '2k', pricingLabel: 'Recraft V4.1 Utility Vector 2k' }),
  ], 'Recraft V4.1 costs come from the public job-set costs endpoint: quality/model_type and resolution both affect credits/image.'),
  imageModel('reve', 'Reve', [
    imageVariant('standard', 'Public pricing', 0.25, { quality: 'Public pricing', pricingLabel: 'Reve' }),
  ]),
  imageModel('wan-22-image', 'Wan 2.2', [
    imageVariant('standard', 'Public pricing', 0.5, { quality: 'Public pricing', pricingLabel: 'Wan 2.2' }),
  ]),
  imageModel('higgsfield-popcorn', 'Higgsfield Popcorn', [
    imageVariant('standard', 'Public pricing', 1.5, { quality: 'Public pricing', pricingLabel: 'Higgsfield Popcorn' }),
  ]),
  imageModel('flux-kontext', 'Flux Kontext', [
    imageVariant('standard', 'Public pricing', 1.5, { quality: 'Public pricing', pricingLabel: 'Flux Kontext' }),
  ]),
  imageModel('multi-reference', 'Multi Reference', [
    imageVariant('standard', 'Public pricing', 1.5, { quality: 'Public pricing', pricingLabel: 'Multi Reference' }),
  ]),
  imageModel('higgsfield-face-swap', 'Higgsfield Face Swap', [
    imageVariant('standard', 'Public pricing', 2, { quality: 'Public pricing', pricingLabel: 'Higgsfield Face Swap' }),
  ]),
  imageModel('higgsfield-character-swap', 'Higgsfield Character Swap', [
    imageVariant('standard', 'Public pricing', 2, { quality: 'Public pricing', pricingLabel: 'Higgsfield Character Swap' }),
  ]),
];

export const lipsyncModels = [
  {
    id: 'higgsfield-speak-20-720',
    name: 'Higgsfield Speak 2.0 720p',
    creditsPerUnit: 14,
    billingSeconds: 5,
  },
  {
    id: 'veo-3-fast-audio-720',
    name: 'Google Veo 3 Fast w/audio 720p',
    creditsPerUnit: 22,
    billingSeconds: 8,
  },
  {
    id: 'veo-3-audio-720',
    name: 'Google Veo 3 w/audio 720p',
    creditsPerUnit: 58,
    billingSeconds: 8,
  },
  {
    id: 'wan-25-speak-fast-720',
    name: 'Wan 2.5 Speak Fast 720p',
    creditsPerUnit: 9,
    billingSeconds: 5,
  },
  {
    id: 'wan-25-speak-fast-1080',
    name: 'Wan 2.5 Speak Fast 1080p',
    creditsPerUnit: 12,
    billingSeconds: 5,
  },
  {
    id: 'wan-25-speak-480',
    name: 'Wan 2.5 Speak 480p',
    creditsPerUnit: 6,
    billingSeconds: 5,
  },
  {
    id: 'wan-25-speak-720',
    name: 'Wan 2.5 Speak 720p',
    creditsPerUnit: 12,
    billingSeconds: 5,
  },
  {
    id: 'wan-25-speak-1080',
    name: 'Wan 2.5 Speak 1080p',
    creditsPerUnit: 20,
    billingSeconds: 5,
  },
  {
    id: 'kling-speak-720',
    name: 'Kling Speak 720p',
    creditsPerUnit: 2,
    billingSeconds: 2,
  },
  {
    id: 'kling-speak-1080',
    name: 'Kling Speak 1080p',
    creditsPerUnit: 4,
    billingSeconds: 2,
  },
  {
    id: 'kling-lipsync-720',
    name: 'Kling Lipsync 720p',
    creditsPerUnit: 2,
    billingSeconds: 5,
  },
  {
    id: 'infinite-talk-480',
    name: 'Infinite Talk 480p',
    creditsPerUnit: 18,
    billingSeconds: 5,
  },
  {
    id: 'infinite-talk-720',
    name: 'Infinite Talk 720p',
    creditsPerUnit: 12,
    billingSeconds: 2,
  },
  {
    id: 'sync-lipsync-2-pro',
    name: 'Sync Lipsync 2 Pro 4K 30FPS',
    creditsPerUnit: 9,
    billingSeconds: 2,
  },
];
