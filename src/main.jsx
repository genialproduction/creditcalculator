import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlertTriangle,
  BadgeDollarSign,
  Calculator,
  Check,
  ChevronDown,
  Clapperboard,
  Copy,
  Image,
  Layers3,
  MapPinned,
  Mic2,
  RefreshCw,
  Sparkles,
  Video,
} from 'lucide-react';
import { imageModels, lipsyncModels, planPresets, videoModels } from './pricingData';
import './styles.css';

const eurDefaultRate = 0.92;
const videoDimensionKeys = ['resolution', 'audio', 'mode', 'quality'];
const imageDimensionKeys = ['resolution', 'quality', 'mode'];
const dimensionLabels = {
  resolution: 'Rezolutie',
  audio: 'Sunet',
  mode: 'Mod',
  quality: 'Calitate',
};

const blankCalculatorState = {
  duration: '',
  planId: '',
  currency: '',
  usdToEur: '',
  videoModelId: '',
  videoVariantId: '',
};

const blankSettings = {
  failed: false,
  successEvery: '',
  startframes: false,
  startframeModel: '',
  startframeVariant: '',
  startframesPerClip: '',
  characterSheet: false,
  characterModel: '',
  characterVariant: '',
  characterImages: '',
  locationSheet: false,
  locationModel: '',
  locationVariant: '',
  locationImages: '',
  lipsync: false,
  lipsyncModel: '',
  lipsyncSeconds: '',
};

const exchangeRateSources = [
  {
    url: 'https://api.frankfurter.app/latest?from=USD&to=EUR',
    parse: (data) => ({
      rate: Number(data?.rates?.EUR),
      date: data?.date || '',
    }),
  },
  {
    url: 'https://open.er-api.com/v6/latest/USD',
    parse: (data) => ({
      rate: Number(data?.rates?.EUR),
      date: data?.time_last_update_utc || '',
    }),
  },
  {
    url: 'https://api.exchangerate-api.com/v4/latest/USD',
    parse: (data) => ({
      rate: Number(data?.rates?.EUR),
      date: data?.date || '',
    }),
  },
];

function formatMoney(value, currency) {
  return new Intl.NumberFormat('ro-RO', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat('ro-RO', {
    maximumFractionDigits: digits,
  }).format(Number.isFinite(value) ? value : 0);
}

function getModel(models, id) {
  return models.find((model) => model.id === id) || null;
}

function getVariant(model, variantId) {
  return model?.variants?.find((variant) => variant.id === variantId) || model?.variants?.[0];
}

function getVariantKey(model, variant) {
  if (!model || !variant) {
    return '';
  }

  return `${model.id}:${variant.id}`;
}

function getDimensionOptions(model, key) {
  if (!model) {
    return [];
  }

  const values = Array.from(new Set((model.variants || []).map((variant) => variant[key]).filter(Boolean)));
  return values.length > 1 ? values.map((value) => ({ value, label: value })) : [];
}

function findVariantForDimension(model, currentVariant, key, value, dimensionKeys) {
  if (!model || !currentVariant) {
    return null;
  }

  const target = Object.fromEntries(dimensionKeys.map((dimension) => [dimension, currentVariant?.[dimension]]));
  target[key] = value;

  const exact = model.variants.find((variant) => (
    dimensionKeys.every((dimension) => !target[dimension] || !variant[dimension] || variant[dimension] === target[dimension])
  ));

  return exact || model.variants.find((variant) => variant[key] === value) || model.variants[0];
}

function App() {
  const [duration, setDuration] = useState(blankCalculatorState.duration);
  const [planId, setPlanId] = useState(blankCalculatorState.planId);
  const [currency, setCurrency] = useState(blankCalculatorState.currency);
  const [usdToEur, setUsdToEur] = useState(blankCalculatorState.usdToEur);
  const [videoModelId, setVideoModelId] = useState(blankCalculatorState.videoModelId);
  const [videoVariantId, setVideoVariantId] = useState(blankCalculatorState.videoVariantId);
  const [costOverrides, setCostOverrides] = useState({});
  const [settings, setSettings] = useState({ ...blankSettings });
  const [exchangeMeta, setExchangeMeta] = useState({
    status: 'loading',
    rate: '',
    date: '',
  });

  useEffect(() => {
    let isActive = true;

    async function loadUsdEurRate() {
      try {
        let loadedRate = null;
        let loadedDate = '';

        for (const source of exchangeRateSources) {
          try {
            const response = await fetch(source.url);
            if (!response.ok) {
              continue;
            }

            const data = await response.json();
            const parsed = source.parse(data);
            if (Number.isFinite(parsed.rate)) {
              loadedRate = parsed.rate;
              loadedDate = parsed.date;
              break;
            }
          } catch {
            // Try the next public exchange-rate source before falling back.
          }
        }

        if (!Number.isFinite(loadedRate)) {
          throw new Error('Exchange rate sources failed');
        }

        if (isActive) {
          const formattedRate = String(loadedRate);
          setUsdToEur(formattedRate);
          setExchangeMeta({
            status: 'loaded',
            rate: formattedRate,
            date: loadedDate,
          });
        }
      } catch {
        if (isActive) {
          setUsdToEur(String(eurDefaultRate));
          setExchangeMeta({
            status: 'fallback',
            rate: String(eurDefaultRate),
            date: '',
          });
        }
      }
    }

    loadUsdEurRate();

    return () => {
      isActive = false;
    };
  }, []);

  const selectedPlan = getModel(planPresets, planId);
  const selectedVideoModel = getModel(videoModels, videoModelId);
  const selectedVideoVariant = getVariant(selectedVideoModel, videoVariantId);
  const videoOverrideKey = getVariantKey(selectedVideoModel, selectedVideoVariant);
  const finalDuration = Math.max(0, Number(duration) || 0);
  const maxSecondsPerGeneration = selectedVideoModel ? Math.max(1, selectedVideoModel.maxGenerationSeconds) : 1;
  const billingSeconds = selectedVideoVariant ? Math.max(1, selectedVideoVariant.billingSeconds) : 1;
  const costPerBillingUnit = selectedVideoVariant ? Number(costOverrides[videoOverrideKey] ?? selectedVideoVariant.creditsPerUnit) : 0;
  const generations = finalDuration > 0 && selectedVideoModel ? Math.ceil(finalDuration / maxSecondsPerGeneration) : 0;
  const videoBillingUnits = finalDuration > 0 && selectedVideoVariant ? Math.ceil(finalDuration / billingSeconds) : 0;
  const videoCredits = selectedVideoVariant ? videoBillingUnits * costPerBillingUnit : 0;

  const currencyMultiplier = currency === 'EUR' ? Number(usdToEur) || eurDefaultRate : 1;
  const displayCurrency = currency || 'USD';

  const breakdown = useMemo(() => {
    const rows = [];
    if (selectedVideoVariant) {
      rows.push({
        id: 'video',
        label: 'Video principal',
        icon: Video,
        unit: `${videoBillingUnits} unitati x ${costPerBillingUnit} cr/${billingSeconds}s (${selectedVideoVariant.label})`,
        credits: videoCredits,
      });
    }

    if (settings.failed && videoCredits > 0) {
      const attemptsPerUsable = Math.max(1, Number(settings.successEvery) || 1);
      const failedAttempts = Math.max(0, attemptsPerUsable - 1);
      rows.push({
        id: 'failed',
        label: 'Generari esuate',
        icon: AlertTriangle,
        unit: `${failedAttempts} ratate + 1 buna din ${attemptsPerUsable} incercari`,
        credits: videoCredits * failedAttempts,
      });
    }

    if (settings.startframes) {
      const model = getModel(imageModels, settings.startframeModel);
      const variant = getVariant(model, settings.startframeVariant);
      const count = generations * (Number(settings.startframesPerClip) || 0);
      if (model && variant) {
        rows.push({
          id: 'startframes',
          label: 'Startframe',
          icon: Image,
          unit: `${count} imagini x ${variant.creditsPerImage} cr (${model.name}, ${variant.label})`,
          credits: count * variant.creditsPerImage,
        });
      }
    }

    if (settings.characterSheet) {
      const model = getModel(imageModels, settings.characterModel);
      const variant = getVariant(model, settings.characterVariant);
      const count = Number(settings.characterImages) || 0;
      if (model && variant) {
        rows.push({
          id: 'character',
          label: 'Character sheet',
          icon: Layers3,
          unit: `${count} imagini x ${variant.creditsPerImage} cr (${model.name}, ${variant.label})`,
          credits: count * variant.creditsPerImage,
        });
      }
    }

    if (settings.locationSheet) {
      const model = getModel(imageModels, settings.locationModel);
      const variant = getVariant(model, settings.locationVariant);
      const count = Number(settings.locationImages) || 0;
      if (model && variant) {
        rows.push({
          id: 'location',
          label: 'Location sheet',
          icon: MapPinned,
          unit: `${count} imagini x ${variant.creditsPerImage} cr (${model.name}, ${variant.label})`,
          credits: count * variant.creditsPerImage,
        });
      }
    }

    if (settings.lipsync) {
      const model = getModel(lipsyncModels, settings.lipsyncModel);
      const seconds = Number(settings.lipsyncSeconds) || Number(duration) || 0;
      if (model) {
        const blocks = Math.ceil(seconds / model.billingSeconds);
        rows.push({
          id: 'lipsync',
          label: 'Lipsync',
          icon: Mic2,
          unit: `${blocks} unitati x ${model.creditsPerUnit} cr/${model.billingSeconds}s`,
          credits: blocks * model.creditsPerUnit,
        });
      }
    }

    return rows;
  }, [
    billingSeconds,
    costPerBillingUnit,
    duration,
    generations,
    selectedVideoVariant,
    settings,
    videoBillingUnits,
    videoCredits,
  ]);

  const totalCredits = breakdown.reduce((sum, row) => sum + row.credits, 0);
  const costPerCreditUsd = selectedPlan?.credits > 0 ? selectedPlan.priceUsd / selectedPlan.credits : 0;
  const estimatedUsd = totalCredits * costPerCreditUsd;
  const estimatedMoney = estimatedUsd * currencyMultiplier;
  const monthlyCapacity = selectedPlan ? selectedPlan.credits / Math.max(totalCredits, 1) : 0;

  function updateSetting(key, value) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function resetCalculator() {
    setDuration(blankCalculatorState.duration);
    setPlanId(blankCalculatorState.planId);
    setCurrency(blankCalculatorState.currency);
    setUsdToEur(exchangeMeta.rate || String(eurDefaultRate));
    setVideoModelId(blankCalculatorState.videoModelId);
    setVideoVariantId(blankCalculatorState.videoVariantId);
    setCostOverrides({});
    setSettings({ ...blankSettings });
  }

  function updateImageModel(prefix, value) {
    const model = getModel(imageModels, value);
    setSettings((current) => ({
      ...current,
      [`${prefix}Model`]: model?.id || '',
      [`${prefix}Variant`]: model?.variants[0]?.id || '',
    }));
  }

  function updateImageVariant(prefix, key, value) {
    setSettings((current) => {
      const model = getModel(imageModels, current[`${prefix}Model`]);
      const variant = getVariant(model, current[`${prefix}Variant`]);
      const nextVariant = findVariantForDimension(model, variant, key, value, imageDimensionKeys);
      return { ...current, [`${prefix}Variant`]: nextVariant?.id || '' };
    });
  }

  function updateVideoModel(value) {
    const model = getModel(videoModels, value);
    setVideoModelId(model?.id || '');
    setVideoVariantId(model?.variants[0]?.id || '');
  }

  function updateVideoVariant(key, value) {
    const nextVariant = findVariantForDimension(
      selectedVideoModel,
      selectedVideoVariant,
      key,
      value,
      videoDimensionKeys,
    );
    setVideoVariantId(nextVariant?.id || '');
  }

  function copySummary() {
    const lines = [
      `Durata: ${duration || 'nesetat'}s`,
      `Model video: ${selectedVideoModel?.name || 'nesetat'}`,
      `Setari video: ${selectedVideoVariant?.label || 'nesetat'}`,
      `Generari video: ${generations} x pana la ${maxSecondsPerGeneration}s`,
      settings.failed ? `Ratie reusita: 1 din ${Math.max(1, Number(settings.successEvery) || 1)} incercari` : 'Ratie reusita: fara generari esuate',
      `Unitati taxare video: ${videoBillingUnits} x ${billingSeconds}s`,
      `Total credite: ${formatNumber(totalCredits, 1)}`,
      `Cost estimat: ${formatMoney(estimatedMoney, displayCurrency)}`,
      ...breakdown.map((row) => `${row.label}: ${formatNumber(row.credits, 1)} credite (${row.unit})`),
    ];
    navigator.clipboard?.writeText(lines.join('\n'));
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark"><Calculator size={20} /></span>
          <div>
            <h1>Higgsfield Cost Calculator</h1>
            <p>Estimare credite si cost per proiect video</p>
          </div>
        </div>
        <div className="top-actions">
          <button className="ghost-button" onClick={resetCalculator}>
            <RefreshCw size={16} />
            Reset total
          </button>
          <button className="ghost-button" onClick={copySummary}>
            <Copy size={16} />
            Copiaza sumar
          </button>
        </div>
      </header>

      <section className="workspace">
        <aside className="control-column">
          <Panel title="Setup proiect" icon={Clapperboard}>
            <Field label="Durata video">
              <div className="unit-input">
                <input aria-label="Durata video in secunde" type="number" min="1" value={duration} onChange={(event) => setDuration(event.target.value)} />
                <span>secunde</span>
              </div>
            </Field>
            <Field label="Model video">
              <Select label="Model video" value={videoModelId} onChange={updateVideoModel} options={videoModels.map(toModelOption)} />
            </Field>
            <VariantControls
              model={selectedVideoModel}
              variant={selectedVideoVariant}
              dimensionKeys={videoDimensionKeys}
              onChange={updateVideoVariant}
              scopeLabel="video"
            />
            <div className="auto-rule">
              <span>Calcul automat</span>
              <strong>{generations} generari / {videoBillingUnits} unitati taxare</strong>
              <p>
                {selectedVideoModel && selectedVideoVariant
                  ? `${selectedVideoModel.name} (${selectedVideoVariant.label}) poate fi impartit in generari de pana la ${maxSecondsPerGeneration}s, iar creditele sunt calculate la ${costPerBillingUnit} cr/${billingSeconds}s. Pentru ${formatNumber(finalDuration)}s finali: ${generations} generari si ${videoBillingUnits} unitati taxabile.`
                  : 'Alege durata, modelul video si setarile lui ca sa porneasca estimarea.'}
              </p>
            </div>
            <div className="one-col">
              <Field label="Cost unitate taxare">
                <div className="unit-input">
                  <input
                    aria-label="Cost unitate taxare in credite"
                    type="number"
                    min="0"
                    step="0.5"
                    disabled={!selectedVideoVariant}
                    value={selectedVideoVariant ? costPerBillingUnit : ''}
                    onChange={(event) => setCostOverrides((current) => ({ ...current, [videoOverrideKey]: event.target.value }))}
                  />
                  <span>{selectedVideoVariant ? `cr/${billingSeconds}s` : 'cr'}</span>
                </div>
              </Field>
            </div>
            <p className="hint">{selectedVideoModel?.note || 'Alege un model video ca sa vezi regula de taxare.'}</p>
          </Panel>

          <Panel title="Plan si moneda" icon={BadgeDollarSign}>
            <Field label="Plan Higgsfield">
              <Select label="Plan Higgsfield" value={planId} onChange={setPlanId} options={planPresets.map(toPlanOption)} />
            </Field>
            <div className="two-col">
              <Field label="Moneda">
                <Select label="Moneda" value={currency} onChange={setCurrency} options={[{ value: 'USD', label: 'USD' }, { value: 'EUR', label: 'EUR' }]} />
              </Field>
              <Field label="USD -> EUR">
                <input
                  aria-label="Rata USD EUR"
                  type="number"
                  step="0.00001"
                  value={usdToEur}
                  readOnly
                />
              </Field>
            </div>
            <p className="hint">
              Cost per credit: {formatMoney(costPerCreditUsd * currencyMultiplier, displayCurrency)}.
              {' '}
              USD {'->'} EUR este {exchangeMeta.status === 'loading'
                ? 'in curs de incarcare automat'
                : `${exchangeMeta.rate}${exchangeMeta.date ? `, actualizat ${exchangeMeta.date}` : ', fallback automat'}`}.
            </p>
          </Panel>
        </aside>

        <section className="main-column">
          <Panel title="Consum inclus in estimare" icon={Sparkles} flush>
            <div className="toggle-grid">
              <ToggleCard
                icon={AlertTriangle}
                title="Generari esuate"
                enabled={settings.failed}
                onToggle={(value) => updateSetting('failed', value)}
              >
                <Field label="Ratie reusita">
                  <div className="ratio-input">
                    <span>1 clip bun din</span>
                    <input
                      aria-label="Incercari per clip bun"
                      type="number"
                      min="1"
                      step="1"
                      value={settings.successEvery}
                      onChange={(event) => updateSetting('successEvery', event.target.value)}
                    />
                    <span>incercari</span>
                  </div>
                </Field>
                <p className="variant-note">
                  1 din {Math.max(1, Number(settings.successEvery) || 1)} inseamna {Math.max(0, (Number(settings.successEvery) || 1) - 1)} incercari ratate pentru fiecare clip video bun.
                </p>
              </ToggleCard>

              <ToggleCard
                icon={Image}
                title="Startframe"
                enabled={settings.startframes}
                onToggle={(value) => updateSetting('startframes', value)}
              >
                <ImageSettings
                  prefix="startframe"
                  scopeLabel="startframe"
                  modelId={settings.startframeModel}
                  variantId={settings.startframeVariant}
                  onModelChange={updateImageModel}
                  onVariantChange={updateImageVariant}
                />
                <Field label="Imagini per generare">
                  <input aria-label="Imagini startframe per generare" type="number" min="0" value={settings.startframesPerClip} onChange={(event) => updateSetting('startframesPerClip', event.target.value)} />
                </Field>
              </ToggleCard>

              <ToggleCard
                icon={Layers3}
                title="Character sheet"
                enabled={settings.characterSheet}
                onToggle={(value) => updateSetting('characterSheet', value)}
              >
                <ImageSettings
                  prefix="character"
                  scopeLabel="character sheet"
                  modelId={settings.characterModel}
                  variantId={settings.characterVariant}
                  onModelChange={updateImageModel}
                  onVariantChange={updateImageVariant}
                />
                <Field label="Numar imagini">
                  <input aria-label="Numar imagini character sheet" type="number" min="0" value={settings.characterImages} onChange={(event) => updateSetting('characterImages', event.target.value)} />
                </Field>
              </ToggleCard>

              <ToggleCard
                icon={MapPinned}
                title="Location sheet"
                enabled={settings.locationSheet}
                onToggle={(value) => updateSetting('locationSheet', value)}
              >
                <ImageSettings
                  prefix="location"
                  scopeLabel="location sheet"
                  modelId={settings.locationModel}
                  variantId={settings.locationVariant}
                  onModelChange={updateImageModel}
                  onVariantChange={updateImageVariant}
                />
                <Field label="Numar imagini">
                  <input aria-label="Numar imagini location sheet" type="number" min="0" value={settings.locationImages} onChange={(event) => updateSetting('locationImages', event.target.value)} />
                </Field>
              </ToggleCard>

              <ToggleCard
                icon={Mic2}
                title="Lipsync"
                enabled={settings.lipsync}
                onToggle={(value) => updateSetting('lipsync', value)}
              >
                <Field label="Model lipsync">
                  <Select label="Model lipsync" value={settings.lipsyncModel} onChange={(value) => updateSetting('lipsyncModel', value)} options={lipsyncModels.map(toLipsyncOption)} />
                </Field>
                <Field label="Secunde lipsync">
                  <input aria-label="Secunde lipsync" type="number" min="0" value={settings.lipsyncSeconds} onChange={(event) => updateSetting('lipsyncSeconds', event.target.value)} />
                </Field>
              </ToggleCard>
            </div>
          </Panel>

          <Panel title="Breakdown credite" icon={RefreshCw} flush>
            <div className="breakdown-table">
              {breakdown.map((row) => {
                const Icon = row.icon;
                return (
                  <div className="breakdown-row" key={row.id}>
                    <span className="row-icon"><Icon size={16} /></span>
                    <div>
                      <strong>{row.label}</strong>
                      <small>{row.unit}</small>
                    </div>
                    <b>{formatNumber(row.credits, 1)}</b>
                  </div>
                );
              })}
            </div>
          </Panel>
        </section>

        <aside className="summary-column">
          <div className="summary-card">
            <p className="summary-label">Total credite</p>
            <strong>{formatNumber(totalCredits, 1)}</strong>
            <span>{generations} generari video / {videoBillingUnits} unitati taxare</span>
          </div>
          <div className="summary-card accent">
            <p className="summary-label">Cost estimat</p>
            <strong>{formatMoney(estimatedMoney, displayCurrency)}</strong>
            <span>Pe baza planului {selectedPlan?.name || 'nesetat'}</span>
          </div>
          <Panel title="Capacitate plan" icon={Check}>
            <div className="capacity">
              <div>
                <span>Proiecte similare/luna</span>
                <strong>{formatNumber(monthlyCapacity, 1)}</strong>
              </div>
              <div>
                <span>Credite plan</span>
                <strong>{formatNumber(selectedPlan?.credits || 0)}</strong>
              </div>
              <div>
                <span>Pret plan</span>
                <strong>{formatMoney((selectedPlan?.priceUsd || 0) * currencyMultiplier, displayCurrency)}</strong>
              </div>
            </div>
            <p className="hint">{selectedPlan?.billingLabel || 'Alege un plan pentru conversia creditelor in bani.'}</p>
          </Panel>
          <Panel title="Note date" icon={AlertTriangle}>
            <p className="hint">
              Datele video, image si lipsync sunt luate din Higgsfield Pricing si endpoint-urile publice compare/costs verificate pe 14 iunie 2026. GPT Image 2 foloseste matricea de preturi din screenshot-urile tale: Low/Mid/High plus 1K/2K/4K.
            </p>
          </Panel>
        </aside>
      </section>
    </main>
  );
}

function Panel({ title, icon: Icon, children, flush = false }) {
  return (
    <section className={`panel ${flush ? 'panel-flush' : ''}`}>
      <div className="panel-title">
        <Icon size={17} />
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <span className="select-wrap">
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Alege...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <ChevronDown size={15} />
    </span>
  );
}

function VariantControls({ model, variant, dimensionKeys, onChange, scopeLabel }) {
  if (!model || !variant) {
    return null;
  }

  const controls = dimensionKeys
    .map((key) => ({ key, options: getDimensionOptions(model, key) }))
    .filter((control) => control.options.length > 0);

  if (!controls.length) {
    return null;
  }

  return (
    <div className="variant-grid">
      {controls.map((control) => (
        <Field key={control.key} label={dimensionLabels[control.key]}>
          <Select
            label={`${dimensionLabels[control.key]} ${scopeLabel}`}
            value={variant[control.key]}
            onChange={(value) => onChange(control.key, value)}
            options={control.options}
          />
        </Field>
      ))}
    </div>
  );
}

function ImageSettings({ prefix, scopeLabel, modelId, variantId, onModelChange, onVariantChange }) {
  const model = getModel(imageModels, modelId);
  const variant = getVariant(model, variantId);

  return (
    <>
      <Field label="Model imagine">
        <Select
          label={`Model imagine ${scopeLabel}`}
          value={model?.id || ''}
          onChange={(value) => onModelChange(prefix, value)}
          options={imageModels.map(toModelOption)}
        />
      </Field>
      <VariantControls
        model={model}
        variant={variant}
        dimensionKeys={imageDimensionKeys}
        onChange={(key, value) => onVariantChange(prefix, key, value)}
        scopeLabel={scopeLabel}
      />
      <p className="variant-note">
        {variant ? `${variant.pricingLabel}: ${variant.creditsPerImage} cr/imagine` : 'Alege un model de imagine ca sa intre in calcul.'}
      </p>
    </>
  );
}

function ToggleCard({ title, icon: Icon, enabled, onToggle, children }) {
  return (
    <article className={`toggle-card ${enabled ? 'enabled' : ''}`}>
      <button className="toggle-head" onClick={() => onToggle(!enabled)} type="button">
        <span><Icon size={17} />{title}</span>
        <span className="switch" aria-checked={enabled} role="switch"><i /></span>
      </button>
      <div className="toggle-body">{children}</div>
    </article>
  );
}

function toModelOption(model) {
  return { value: model.id, label: model.name };
}

function toLipsyncOption(model) {
  return { value: model.id, label: `${model.name} - ${model.creditsPerUnit} cr/${model.billingSeconds}s` };
}

function toPlanOption(plan) {
  return { value: plan.id, label: `${plan.name} - ${plan.credits} cr - ${plan.billingLabel}` };
}

createRoot(document.getElementById('root')).render(<App />);
