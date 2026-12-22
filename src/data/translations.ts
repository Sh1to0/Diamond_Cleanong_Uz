import type { AddonId, Locale, PropertyType, ServiceId } from '../types';

export interface ServiceText {
  title: string;
  shortDesc: string;
  durationHint: string;
  rateLabel: string;
  checklistTitle: string;
  checklist: string[];
  idealFor: string;
}

export interface AddonText {
  title: string;
  description: string;
}

export interface TranslationBundle {
  nav: {
    services: string;
    addons: string;
    results: string;
    estimator: string;
    about: string;
    bookCta: string;
  };
  hero: {
    eyebrowRegion: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    stats: {
      value: string;
      label: string;
      context: string;
    }[];
  };
  servicesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    viewChecklist: string;
    estimateThis: string;
    includedLabel: string;
    idealForLabel: string;
    close: string;
    items: Record<ServiceId, ServiceText>;
  };
  addonsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    addLabel: string;
    addedLabel: string;
    openEstimator: string;
    items: Record<AddonId, AddonText>;
  };
  resultsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    sliderHint: string;
    casePrimary: {
      meta: string;
      title: string;
      summary: string;
      metrics: { value: string; label: string }[];
    };
    caseSecondary: {
      meta: string;
      title: string;
      summary: string;
      metrics: { value: string; label: string }[];
    };
  };
  estimator: {
    kicker: string;
    title: string;
    subtitle: string;
    serviceLabel: string;
    propertyLabel: string;
    propertyTypes: Record<PropertyType, string>;
    areaLabel: string;
    bathroomsLabel: string;
    addonsLabel: string;
    summaryTitle: string;
    baseLine: string;
    bathroomsLine: string;
    addonsLine: string;
    totalRangeLabel: string;
    teamLabel: string;
    specialistsUnit: string;
    durationLabel: string;
    hoursUnit: string;
    note: string;
    applyToBooking: string;
  };
  aboutProcess: {
    kicker: string;
    title: string;
    bioLead: string;
    bioLines: string[];
    slogan: string;
    stepsHeading: string;
    steps: { index: string; title: string; desc: string }[];
    pillars: { title: string; desc: string }[];
  };
  testimonials: {
    kicker: string;
    title: string;
    items: {
      quote: string;
      author: string;
      service: string;
    }[];
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    directTitle: string;
    directSubtitle: string;
    phoneLabel: string;
    instagramLabel: string;
    telegramLabel: string;
    hoursLabel: string;
    paymentNote: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    serviceLabel: string;
    dateLabel: string;
    timeSlotLabel: string;
    timeSlots: string[];
    areaLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    estimatedBanner: string;
    submitBtn: string;
    errors: {
      name: string;
      phone: string;
      date: string;
    };
    success: {
      title: string;
      subtitle: string;
      orderCodeLabel: string;
      copySummary: string;
      copied: string;
      openTelegram: string;
      openInstagram: string;
      newRequest: string;
    };
  };
  footer: {
    tagline: string;
    servicesHeading: string;
    companyHeading: string;
    hoursHeading: string;
    regionLine: string;
    rights: string;
    langLabel: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  en: {
    nav: {
      services: 'Services',
      addons: 'Extras',
      results: 'Results',
      estimator: 'Pricing',
      about: 'About',
      bookCta: 'Book Cleaning',
    },
    hero: {
      eyebrowRegion: 'Tashkent Region · Homes & Offices',
      headline: 'Cleanliness is our business. Spotless down to every corner.',
      subtitle:
        'Professional cleaning for homes and offices across Tashkent Region. From detailed wet cleaning and post-disinfection recovery to steam care and 12 add-on services.',
      primaryCta: 'Estimate Price & Book',
      secondaryCta: 'Explore services',
      imageAlt: 'Sunlit modern living room with spotless floors and clear panoramic windows',
      stats: [
        { value: '2,683', label: 'Instagram community', context: '@diamond_cleaning.uz · 51 posts' },
        { value: '12+', label: 'Add-on services', context: 'Tailored room-by-room extras' },
        { value: '9-point', label: 'Core checklists', context: 'Wet & post-disinfection protocols' },
        { value: 'Guaranteed', label: 'Quality & trust', context: 'Final inspection before sign-off' },
      ],
    },
    servicesSection: {
      kicker: 'Core Services',
      title: 'Structured cleaning protocols for every home and office.',
      subtitle:
        'Every package follows a clear written checklist so you know exactly what is washed, wiped, disinfected, and inspected.',
      viewChecklist: 'View full checklist',
      estimateThis: 'Estimate this service',
      includedLabel: 'Included checklist items',
      idealForLabel: 'Recommended for',
      close: 'Close',
      items: {
        'wet-cleaning': {
          title: 'Wet Cleaning (Namli Tozalash)',
          shortDesc:
            'Complete upkeep restoring cleanliness and order in every corner of your home: dusting up to 2m, exterior appliances, bathrooms, floors, baseboards, and kitchen work surfaces.',
          durationHint: '3–5 hours · 2–3 specialists',
          rateLabel: "from 12 000 so'm / m²",
          checklistTitle: 'Wet Cleaning Checklist (9 Points)',
          idealFor: 'Regular home and office upkeep, weekly or monthly resets.',
          checklist: [
            'Dust collection from all surfaces up to 2 m height (furniture, walls, window sills, and room objects)',
            'Cleaning mirrors and glass surfaces such as tables and vases (excluding windows)',
            'Exterior cleaning of appliances only (fridge, stove, washing machine — interiors excluded)',
            'Cleaning and washing plumbing fixtures and bathrooms (toilets, sinks, bathtubs)',
            'Removing dust and dirt from floors and baseboards',
            'Dusting electronics and radiators (computers, TVs, heating radiators)',
            'Taking out trash to waste containers after cleaning',
            'Sweeping and mopping all floors',
            'Washing kitchen work surfaces (countertops, stove, sink, food-prep areas)',
          ],
        },
        'post-disinfection': {
          title: 'Post-Disinfection Cleaning',
          shortDesc:
            'Thorough removal of disinfectant chemical residue, wet-washing of all high-touch surfaces, sanitary rooms, glass partitions, ventilation, and final quality inspection.',
          durationHint: '4–6 hours · 2–4 specialists',
          rateLabel: "from 18 000 so'm / m²",
          checklistTitle: 'Post-Disinfection Checklist (9 Points)',
          idealFor: 'Homes, clinics, and offices after pest control or professional disinfection.',
          checklist: [
            'Removing disinfectant solution residue from all surfaces',
            'Wet cleaning of floors, walls, doors, and baseboards',
            'Cleaning and wiping furniture, countertops, window sills, and shelves',
            'Washing door handles, switches, outlets, and other frequently touched surfaces',
            'Cleaning sanitary rooms using professional detergents',
            'Washing mirrors, glass partitions, and other glass surfaces',
            'Dusting horizontal and vertical surfaces',
            'Ventilating all rooms where possible',
            'Final cleaning quality inspection before handover',
          ],
        },
        'upholstery-carpet': {
          title: 'Carpet & Upholstery Cleaning',
          shortDesc:
            'On-site wet extraction cleaning for carpets, sofas, armchairs, and mattresses to lift embedded dust, stains, and odors right inside your home.',
          durationHint: '2–4 hours · 1–2 specialists',
          rateLabel: "from 380 000 so'm",
          checklistTitle: 'On-Site Extraction Scope',
          idealFor: 'Sofas, mattresses, living room carpets, and dining chairs.',
          checklist: [
            'Inspection of carpet and upholstery fabric type before treatment',
            'Targeted stain pre-treatment for food, drinks, and everyday marks',
            'Deep extraction washing using professional wet-vacuum equipment',
            'Rinsing out detergent residue for a clean, fresh finish',
            'Odor reduction and low-moisture drying preparation',
          ],
        },
        'kitchen-deep': {
          title: 'Deep Kitchen Cleaning',
          shortDesc:
            'Intensive degreasing of gas stoves, countertops, sinks, interior and exterior appliances, range hoods, walls, and ceilings.',
          durationHint: '3–5 hours · 2 specialists',
          rateLabel: "from 16 000 so'm / m²",
          checklistTitle: 'Deep Kitchen Scope',
          idealFor: 'Heavy cooking kitchens, seasonal resets, and move-in prep.',
          checklist: [
            'Gas stove, oven, microwave, and refrigerator cleaned inside and out',
            'Range hood (vityajka) disassembled, degreased inside, and reinstalled',
            'Countertops, backsplash walls, sinks, and reachable ceiling areas washed',
            'Kitchen cabinet fronts and high-touch handles degreased',
          ],
        },
        'steam-sanitary': {
          title: 'Steam & Sanitary Care',
          shortDesc:
            'Full-apartment steam cleaner sanitization combined with tile and floor grout scrubbing and deep bathroom restoration.',
          durationHint: '3–5 hours · 2–3 specialists',
          rateLabel: "from 15 000 so'm / m²",
          checklistTitle: 'Steam & Grout Scope',
          idealFor: 'Allergy-conscious families, bathrooms, and heavily used tiled floors.',
          checklist: [
            'Comprehensive steam cleaning across the entire apartment',
            'Scrubbing and brightening tile and floor grout seams',
            'Deep washing of sanitary rooms, toilets, showers, and fixtures',
            'Chemical-light high-temperature hygiene for sensitive areas',
          ],
        },
      },
    },
    addonsSection: {
      kicker: '12 Additional Services',
      title: 'Customize your visit with exact add-on tasks.',
      subtitle:
        'Select any combination below to include it directly in your instant quote calculator.',
      addLabel: 'Add to estimate',
      addedLabel: 'Added',
      openEstimator: 'View live estimate',
      items: {
        windows: {
          title: 'Window washing',
          description: 'Washing and polishing windows using dedicated glass detergents.',
        },
        'kitchen-deep': {
          title: 'Deep kitchen cleaning',
          description: 'Gas stove, countertops, sinks, interior & exterior appliances, walls, and ceilings.',
        },
        ironing: {
          title: 'Ironing clothes',
          description: 'Steam ironing of dry clothes and household linens after washing.',
        },
        laundry: {
          title: 'Laundry service',
          description: 'Sorting, washing, and hanging laundry as agreed with the client.',
        },
        'bed-linen': {
          title: 'Bed linen change',
          description: 'Replacing used sheets with fresh ones; washing & ironing available on request.',
        },
        'range-hood': {
          title: 'Range hood (Vityajka)',
          description: 'Disassembling interior parts, deep degreasing, reassembling, and reinstalling.',
        },
        'appliances-inside': {
          title: 'Interior appliance wash',
          description: 'Deep cleaning inside microwave, refrigerator, gas stove, and oven.',
        },
        'carpet-upholstery': {
          title: 'Carpet & sofa dry clean',
          description: 'On-site deep extraction cleaning for rugs and upholstered furniture.',
        },
        balcony: {
          title: 'Balcony organization',
          description: 'Sweeping, washing, and tidying up your balcony or loggia.',
        },
        'tile-grout': {
          title: 'Tile & floor grout cleaning',
          description: 'Targeted scrubbing to remove dirt trapped in tile and floor seams.',
        },
        'full-steam': {
          title: 'Full-home steam cleaner',
          description: 'Comprehensive high-temperature steam treatment throughout the apartment.',
        },
        'bathroom-wash': {
          title: 'Bathroom deep wash',
          description: 'Thorough sanitizing and washing of sanitary rooms and fixtures.',
        },
      },
    },
    resultsSection: {
      kicker: 'Before & After',
      title: 'Drag across the frame to inspect the difference.',
      subtitle:
        'Removing stubborn dust, tape residue, and grease without harming delicate stone, matte cabinetry, or glass.',
      beforeLabel: 'Before · Heavy dust & tape',
      afterLabel: 'After · Diamond finish',
      sliderHint: 'Drag slider horizontally or use arrow keys',
      casePrimary: {
        meta: 'Residential Project · Deep Reset',
        title: 'Kitchen counters, slate flooring, and glass restored to mirror clarity.',
        summary:
          'Fine dust coated the dark slate floor, oven glass, and quartz counters. Our crew cleared all residue, wiped every cabinet surface, and finished with a final checklist inspection.',
        metrics: [
          { value: '135 m²', label: 'Cleaned area' },
          { value: '6.5 hrs', label: 'Total turnaround' },
          { value: '100%', label: 'Passed checklist' },
        ],
      },
      caseSecondary: {
        meta: 'Kitchen & Surfaces · Full Detailing',
        title: 'Complete island, cabinetry, and floor grout refresh.',
        summary:
          'Deep degreased cooking areas, polished white quartz surfaces, scrubbed tile grout lines, and restored glass panes to streak-free brilliance.',
        metrics: [
          { value: '190 m²', label: 'Total space' },
          { value: '5 hrs', label: 'Total turnaround' },
          { value: '9 pts', label: 'Checklist verified' },
        ],
      },
    },
    estimator: {
      kicker: 'Price Calculator',
      title: 'Build your custom estimate in seconds.',
      subtitle:
        'Choose your core package, floor area, and any of the 12 extra services to see an estimated UZS range. Exact price is confirmed before work starts.',
      serviceLabel: 'Core service',
      propertyLabel: 'Property type',
      propertyTypes: {
        apartment: 'Apartment',
        house: 'Private House',
        office: 'Office',
      },
      areaLabel: 'Floor area',
      bathroomsLabel: 'Bathrooms',
      addonsLabel: 'Extra services (12 available)',
      summaryTitle: 'Estimated quote',
      baseLine: 'Core service scope',
      bathroomsLine: 'Additional bathrooms',
      addonsLine: 'Selected extras',
      totalRangeLabel: 'Estimated range',
      teamLabel: 'Suggested crew',
      specialistsUnit: 'specialists',
      durationLabel: 'Estimated time',
      hoursUnit: 'hours',
      note: 'Final price is confirmed via photo check or on arrival before cleaning starts. Estimates shown in UZS.',
      applyToBooking: 'Send estimate to booking',
    },
    aboutProcess: {
      kicker: 'About Diamond Cleaning',
      title: 'Quality, trust, and a cleanliness guarantee.',
      bioLead: 'Professional cleaning service for homes and offices across Tashkent Region.',
      bioLines: [
        'With a growing community of 2,683 followers on Instagram (@diamond_cleaning.uz), our team focuses on honest checklists, careful surface handling, and dependable communication.',
        'Whether you need routine wet cleaning, careful post-disinfection chemical removal, deep kitchen degreasing, or sofa extraction — we arrive equipped and inspect the finished result with you.',
      ],
      slogan: 'Tozalik — bizning ishmiz',
      stepsHeading: 'How booking works',
      steps: [
        {
          index: '01',
          title: 'Choose services & send request',
          desc: 'Pick your checklist and extras on this page or message @diamond_cleaningg on Telegram with quick photos.',
        },
        {
          index: '02',
          title: 'Equipped team cleans thoroughly',
          desc: 'Our crew brings the right vacuums, steam cleaner, extraction gear, and surface-safe detergents.',
        },
        {
          index: '03',
          title: 'Final quality inspection',
          desc: 'We walk through the finished rooms against the checklist and ventilate before handover.',
        },
      ],
      pillars: [
        {
          title: 'Sifat — Quality',
          desc: 'Dedicated tools and clear checklists for wet cleaning, disinfection recovery, and kitchens.',
        },
        {
          title: 'Ishonch — Trust',
          desc: 'Direct phone, Telegram, and Instagram communication with transparent scope before arrival.',
        },
        {
          title: 'Kafolat — Guarantee',
          desc: 'Every visit concludes with a final quality check across all agreed surfaces.',
        },
      ],
    },
    testimonials: {
      kicker: 'Client Feedback',
      title: 'Consistent results clients return for.',
      items: [
        {
          quote:
            'After disinfection treatment we were worried about chemical residue around the kids. The team wiped every handle, switch, floor, and windowsill and ventilated every room cleanly.',
          author: 'Dilshod Karimov',
          service: 'Post-Disinfection Cleaning',
        },
        {
          quote:
            'I added the range hood disassembly and interior fridge cleaning to a wet cleaning visit. Having the hood actually taken apart and degreased made the whole kitchen look brand new.',
          author: 'Madina Yusupova',
          service: 'Wet Cleaning + Deep Kitchen',
        },
        {
          quote:
            'We use Diamond Cleaning for our office upkeep. Clear communication on Telegram, on-time arrival, and thorough attention to glass partitions, desks, and restrooms.',
          author: 'Rustam Alimov',
          service: 'Office Maintenance',
        },
      ],
    },
    faq: {
      kicker: 'FAQ',
      title: 'Common questions before booking.',
      subtitle: 'Quick answers about checklists, supplies, and scheduling.',
      items: [
        {
          q: 'What is included in Wet Cleaning (Namli tozalash)?',
          a: 'Our 9-point protocol covers dusting up to 2m height, mirrors and glass tables (excluding windows), exterior appliance cleaning, bathrooms and plumbing, floors and baseboards, electronics and radiators, trash removal, sweeping/mopping, and kitchen work surfaces.',
        },
        {
          q: 'How is Post-Disinfection Cleaning different?',
          a: 'It specifically removes disinfectant solution residue from all surfaces, wet-washes walls, doors, handles, switches, and outlets, cleans sanitary rooms and glass partitions, ventilates the rooms, and ends with a final inspection.',
        },
        {
          q: 'Can I book extra services like windows, hood, or sofa cleaning together?',
          a: 'Yes. All 12 additional services — from window washing, laundry, and ironing to range hood disassembly, tile grout scrubbing, and carpet/sofa extraction — can be combined inside the price estimator.',
        },
        {
          q: 'Where do you operate?',
          a: 'We serve homes and offices across Tashkent Region. Call +998 95 022 99 11 or message us on Telegram to confirm scheduling for your address.',
        },
        {
          q: 'How is the final price confirmed?',
          a: 'The calculator provides a transparent estimated range in UZS. Once you send your request or quick room photos on Telegram/Instagram, our dispatcher confirms the exact price before work begins.',
        },
      ],
    },
    booking: {
      kicker: 'Book a Visit',
      title: 'Ready to schedule your cleaning?',
      subtitle:
        'Fill in your details to create a ready-to-send order summary for Telegram or Instagram — or call us directly.',
      directTitle: 'Direct channels',
      directSubtitle: 'Prefer sending quick photos of your rooms or furniture first? Reach out directly.',
      phoneLabel: 'Phone',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
      hoursLabel: 'Working hours',
      paymentNote: 'Tashkent Region · Homes & Offices · Quality guaranteed',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Sarvar Rakhimov',
      phoneInputLabel: 'Phone number',
      phonePlaceholder: '+998 95 000 00 00',
      addressLabel: 'Area / Address (optional)',
      addressPlaceholder: 'Street, building, or landmark in Tashkent Region',
      serviceLabel: 'Core service',
      dateLabel: 'Preferred date',
      timeSlotLabel: 'Arrival window',
      timeSlots: ['09:00 – 10:00', '11:00 – 12:00', '14:00 – 15:00', '17:00 – 18:00'],
      areaLabel: 'Approx. area (m²)',
      notesLabel: 'Notes or special requests (optional)',
      notesPlaceholder: 'Floor number, stubborn stains, pets, parking…',
      estimatedBanner: 'Attached estimate:',
      submitBtn: 'Prepare Booking Request',
      errors: {
        name: 'Please enter your name.',
        phone: 'Please enter a valid Uzbekistan phone number (at least 9 digits).',
        date: 'Please select a preferred date.',
      },
      success: {
        title: 'Booking summary ready',
        subtitle:
          'Copy this summary or open Telegram / Instagram to send it directly to Diamond Cleaning.',
        orderCodeLabel: 'Reference',
        copySummary: 'Copy order summary',
        copied: 'Copied to clipboard',
        openTelegram: 'Send via Telegram',
        openInstagram: 'Message on Instagram',
        newRequest: 'Create another request',
      },
    },
    footer: {
      tagline:
        'Tozalik — bizning ishmiz. Professional residential and office cleaning with quality, trust, and cleanliness guarantee.',
      servicesHeading: 'Core Services',
      companyHeading: 'Navigation',
      hoursHeading: 'Contact & Hours',
      regionLine: 'Operating across Tashkent Region, Uzbekistan',
      rights: 'Diamond Cleaning. All rights reserved.',
      langLabel: 'Language',
    },
  },

  ru: {
    nav: {
      services: 'Услуги',
      addons: 'Доп. услуги',
      results: 'Результаты',
      estimator: 'Калькулятор',
      about: 'О нас',
      bookCta: 'Заказать уборку',
    },
    hero: {
      eyebrowRegion: 'Ташкентская область · Дома и офисы',
      headline: 'Чистота — наша работа. Порядок в каждом уголке.',
      subtitle:
        'Профессиональный клининг домов и офисов по Ташкентской области. Влажная уборка, уборка после дезинфекции, химчистка мебели и 12 дополнительных услуг.',
      primaryCta: 'Рассчитать цену и заказать',
      secondaryCta: 'Смотреть услуги',
      imageAlt: 'Светлая современная гостиная с идеально чистым полом и окнами',
      stats: [
        { value: '2 683', label: 'Подписчиков в Instagram', context: '@diamond_cleaning.uz · 51 публикация' },
        { value: '12+', label: 'Доп. услуг', context: 'Собираются под задачи клиента' },
        { value: '9 пунктов', label: 'Чёткий чек-лист', context: 'Влажная и после дезинфекции' },
        { value: 'Гарантия', label: 'Качество и доверие', context: 'Финальная проверка результата' },
      ],
    },
    servicesSection: {
      kicker: 'Основные услуги',
      title: 'Продуманные протоколы уборки для дома и офиса.',
      subtitle:
        'Каждый пакет строится по понятному чек-листу — вы заранее знаете, что будет вымыто, протёрто и проверено.',
      viewChecklist: 'Открыть чек-лист',
      estimateThis: 'Рассчитать стоимость',
      includedLabel: 'Что входит по чек-листу',
      idealForLabel: 'Подходит для',
      close: 'Закрыть',
      items: {
        'wet-cleaning': {
          title: 'Влажная уборка (Namli tozalash)',
          shortDesc:
            'Чистота и порядок в каждом уголке: пыль до 2 м, зеркала, техника снаружи, сантехника, полы, плинтусы, вынос мусора и рабочая зона кухни.',
          durationHint: '3–5 часов · 2–3 клинера',
          rateLabel: 'от 12 000 сум / м²',
          checklistTitle: 'Чек-лист влажной уборки (9 пунктов)',
          idealFor: 'Регулярного поддержания чистоты в квартире, доме или офисе.',
          checklist: [
            'Сбор пыли со всех поверхностей на высоте до 2 м (мебель, стены, подоконники, предметы)',
            'Чистка зеркал и стеклянных поверхностей (столы, вазы и т.д., кроме окон)',
            'Мытьё техники только снаружи (холодильник, плита, стиральная машина без внутренних частей)',
            'Чистка и мойка сантехники и санузлов (унитазы, раковины, ванны)',
            'Удаление пыли и грязи с полов и плинтусов',
            'Удаление пыли с устройств и радиаторов (компьютеры, телевизоры, батареи)',
            'Вынос мусора в контейнеры после уборки',
            'Подметание и влажное мытьё полов',
            'Мойка рабочих поверхностей кухни (столешницы, плита, раковина, зоны готовки)',
          ],
        },
        'post-disinfection': {
          title: 'Уборка после дезинфекции',
          shortDesc:
            'Полное удаление остатков дезраствора со всех поверхностей, мойка стен, дверей, ручек, выключателей, санузлов, проветривание и финальная проверка.',
          durationHint: '4–6 часов · 2–4 клинера',
          rateLabel: 'от 18 000 сум / м²',
          checklistTitle: 'Чек-лист после дезинфекции (9 пунктов)',
          idealFor: 'Квартир, домов, клиник и офисов после обработки и дезинфекции.',
          checklist: [
            'Очистка всех поверхностей от остатков дезинфицирующего раствора',
            'Влажная уборка полов, стен, дверей и плинтусов',
            'Чистка и протирка мебели, столешниц, подоконников и полок',
            'Мытьё дверных ручек, выключателей, розеток и часто касаемых поверхностей',
            'Уборка санитарных комнат профессиональными моющими средствами',
            'Мытьё зеркал, стеклянных перегородок и других стеклянных поверхностей',
            'Удаление пыли с горизонтальных и вертикальных поверхностей',
            'Проветривание помещений (при возможности)',
            'Финальная проверка качества уборки',
          ],
        },
        'upholstery-carpet': {
          title: 'Химчистка ковров и мебели',
          shortDesc:
            'Химическая чистка ковров, диванов, кресел и матрасов прямо на месте с помощью профессионального моющего пылесоса.',
          durationHint: '2–4 часа · 1–2 мастера',
          rateLabel: 'от 380 000 сум',
          checklistTitle: 'Состав химчистки на месте',
          idealFor: 'Диванов, ковров, матрасов и мягких стульев.',
          checklist: [
            'Оценка материала ковра или обивки перед началом работы',
            'Точечная обработка пятен от еды, напитков и загрязнений',
            'Глубокая экстракторная чистка моющим пылесосом',
            'Промывка от остатков моющих средств',
            'Освежение ткани и снижение остаточной влаги',
          ],
        },
        'kitchen-deep': {
          title: 'Глубокий клининг кухни',
          shortDesc:
            'Очистка газовой плиты, столешниц, раковин, бытовой техники снаружи и внутри, разбор вытяжки, мойка стен и потолков.',
          durationHint: '3–5 часов · 2 клинера',
          rateLabel: 'от 16 000 сум / м²',
          checklistTitle: 'Состав клининга кухни',
          idealFor: 'Сложных кухонных загрязнений и сезонной генеральной уборки.',
          checklist: [
            'Мытьё микроволновки, холодильника, газовой плиты и духовки внутри и снаружи',
            'Разбор вытяжки (vityajka), чистка внутренностей, сборка и обратная установка',
            'Глубокая чистка столешниц, раковины, стен и потолков',
            'Обезжиривание фасадов шкафов и ручек',
          ],
        },
        'steam-sanitary': {
          title: 'Паровая уборка и санузел',
          shortDesc:
            'Комплексное использование пароочистителя по всей квартире, очистка межплиточных швов и глубокая мойка санузла.',
          durationHint: '3–5 часов · 2–3 клинера',
          rateLabel: 'от 15 000 сум / м²',
          checklistTitle: 'Паровая обработка и швы',
          idealFor: 'Санузлов, кухонного кафеля и семей с повышенными требованиями к гигиене.',
          checklist: [
            'Комплексная паровая чистка всей квартиры',
            'Очистка швов кафеля и напольной плитки',
            'Глубокое мытьё и обработка санузлов',
            'Бережная высокотемпературная гигиена поверхностей',
          ],
        },
      },
    },
    addonsSection: {
      kicker: '12 дополнительных услуг',
      title: 'Добавьте нужные задачи к любому заказу.',
      subtitle:
        'Нажмите на любую услугу, чтобы сразу включить её в расчёт стоимости ниже.',
      addLabel: 'Добавить в расчёт',
      addedLabel: 'Добавлено',
      openEstimator: 'Перейти к расчёту',
      items: {
        windows: {
          title: 'Мытьё окон',
          description: 'Мытьё и чистка окон профессиональными средствами для стёкол.',
        },
        'kitchen-deep': {
          title: 'Клининг кухни',
          description: 'Газовая плита, столешницы, раковины, техника внутри и снаружи, стены и потолки.',
        },
        ironing: {
          title: 'Глажка белья',
          description: 'Глажка паром, сухих вещей и изделий после стирки.',
        },
        laundry: {
          title: 'Стирка белья',
          description: 'По согласованию: сортировка, стирка и развешивание белья.',
        },
        'bed-linen': {
          title: 'Смена постельного белья',
          description: 'Замена белья на чистое; при необходимости стирка и глажка.',
        },
        'range-hood': {
          title: 'Вытяжка (Vityajka)',
          description: 'Разбор внутренней части вытяжки, глубокая чистка, сборка и установка.',
        },
        'appliances-inside': {
          title: 'Техника внутри',
          description: 'Внутреннее мытьё микроволновки, холодильника, плиты и духовки.',
        },
        'carpet-upholstery': {
          title: 'Химчистка ковров и мебели',
          description: 'Чистка на месте с помощью профессионального моющего пылесоса.',
        },
        balcony: {
          title: 'Уборка балкона',
          description: 'Очистка, мытьё и наведение порядка на балконе или лоджии.',
        },
        'tile-grout': {
          title: 'Чистка швов плитки',
          description: 'Глубокая чистка межплиточных швов на полу и кафеле.',
        },
        'full-steam': {
          title: 'Комплексная паровая чистка',
          description: 'Обработка пароочистителем по всей квартире.',
        },
        'bathroom-wash': {
          title: 'Мытьё санузла',
          description: 'Тщательная мойка и очистка санитарной комнаты и сантехники.',
        },
      },
    },
    resultsSection: {
      kicker: 'До и после',
      title: 'Потяните ползунок, чтобы сравнить результат.',
      subtitle:
        'Удаляем пыль, жир и остатки скотча бережно, не повреждая тёмный камень, фасады и стекло.',
      beforeLabel: 'До · Пыль и следы работ',
      afterLabel: 'После · Diamond Cleaning',
      sliderHint: 'Двигайте ползунок мышью, пальцем или стрелками',
      casePrimary: {
        meta: 'Жилой объект · Комплексная уборка',
        title: 'Столешницы, тёмный пол и стекло доведены до чистоты.',
        summary:
          'Сняли строительную пыль и остатки ленты со столешниц, отполировали стекло духовки и тёмный кафель, завершив работу контрольной проверкой.',
        metrics: [
          { value: '135 м²', label: 'Площадь' },
          { value: '6.5 ч', label: 'Время работ' },
          { value: '100%', label: 'Проверка' },
        ],
      },
      caseSecondary: {
        meta: 'Кухня и поверхности · Детейлинг',
        title: 'Полное обновление острова, шкафов и швов плитки.',
        summary:
          'Обезжирили зону готовки, отполировали кварцевые поверхности, очистили швы плитки и убрали разводы со стёкол.',
        metrics: [
          { value: '190 м²', label: 'Общий объём' },
          { value: '5 ч', label: 'Время работ' },
          { value: '9 п.', label: 'Чек-лист' },
        ],
      },
    },
    estimator: {
      kicker: 'Калькулятор стоимости',
      title: 'Соберите расчёт под ваши задачи.',
      subtitle:
        'Выберите основную услугу, площадь и любые из 12 доп. услуг — точная цена подтверждается перед началом работ.',
      serviceLabel: 'Основная услуга',
      propertyLabel: 'Тип объекта',
      propertyTypes: {
        apartment: 'Квартира',
        house: 'Частный дом',
        office: 'Офис',
      },
      areaLabel: 'Площадь помещения',
      bathroomsLabel: 'Санузлы',
      addonsLabel: 'Дополнительные услуги (12 шт.)',
      summaryTitle: 'Предварительный расчёт',
      baseLine: 'Основная услуга',
      bathroomsLine: 'Доп. санузлы',
      addonsLine: 'Выбранные доп. услуги',
      totalRangeLabel: 'Ориентировочно',
      teamLabel: 'Бригада',
      specialistsUnit: 'клинера',
      durationLabel: 'Длительность',
      hoursUnit: 'ч',
      note: 'Точная сумма подтверждается по фото в Telegram/Instagram или на месте до начала работ.',
      applyToBooking: 'Передать расчёт в заявку',
    },
    aboutProcess: {
      kicker: 'О Diamond Cleaning',
      title: 'Качество, доверие и гарантия чистоты.',
      bioLead: 'Профессиональный клининг для домов и офисов по Ташкентской области.',
      bioLines: [
        'За нашей работой следят 2 683 подписчика в Instagram (@diamond_cleaning.uz). Мы опираемся на понятные чек-листы, бережное отношение к поверхностям и живую связь с клиентом.',
        'Влажная уборка, уборка после дезинфекции, глубокий клининг кухни, вытяжки или химчистка мягкой мебели — приезжаем с нужным оборудованием и сдаём работу после финальной проверки.',
      ],
      slogan: 'Tozalik — bizning ishmiz',
      stepsHeading: 'Как проходит заказ',
      steps: [
        {
          index: '01',
          title: 'Выбор услуг и заявка',
          desc: 'Отметьте нужные пункты на сайте или напишите @diamond_cleaningg в Telegram с кратким описанием или фото.',
        },
        {
          index: '02',
          title: 'Выезд и уборка по чек-листу',
          desc: 'Мастера приезжают со своим оборудованием: пылесосами, пароочистителем и профессиональными средствами.',
        },
        {
          index: '03',
          title: 'Финальная проверка качества',
          desc: 'Проверяем все поверхности по чек-листу и проветриваем помещения перед сдачей.',
        },
      ],
      pillars: [
        {
          title: 'Sifat — Качество',
          desc: 'Продуманные чек-листы для влажной уборки, кухни и уборки после дезинфекции.',
        },
        {
          title: 'Ishonch — Доверие',
          desc: 'Прямая связь по телефону, в Telegram и Instagram без лишних посредников.',
        },
        {
          title: 'Kafolat — Гарантия',
          desc: 'Каждый выезд завершается финальной проверкой качества уборки.',
        },
      ],
    },
    testimonials: {
      kicker: 'Отзывы клиентов',
      title: 'Результат, ради которого обращаются снова.',
      items: [
        {
          quote:
            'После дезинфекции переживали за остатки химии дома. Команда тщательно протёрла все ручки, выключатели, полы, подоконники и хорошо проветрила комнаты.',
          author: 'Дильшод Каримов',
          service: 'Уборка после дезинфекции',
        },
        {
          quote:
            'К влажной уборке добавили разбор вытяжки и мойку холодильника внутри. Вытяжку реально разобрали, отмыли и собрали обратно — кухня как новая.',
          author: 'Мадина Юсупова',
          service: 'Влажная + кухня',
        },
        {
          quote:
            'Регулярно заказываем уборку офиса. Удобная связь через Telegram, пунктуальность и аккуратная работа со стеклянными перегородками и санузлами.',
          author: 'Рустам Алимов',
          service: 'Уборка офиса',
        },
      ],
    },
    faq: {
      kicker: 'Частые вопросы',
      title: 'Что важно знать перед заказом.',
      subtitle: 'Короткие ответы о чек-листах, оборудовании и расчёте.',
      items: [
        {
          q: 'Что входит во влажную уборку (Namli tozalash)?',
          a: '9 пунктов: пыль до 2 м, зеркала и стеклянные поверхности (кроме окон), техника снаружи, сантехника и санузлы, полы и плинтусы, пыль с устройств и радиаторов, вынос мусора, мытьё полов и рабочая поверхность кухни.',
        },
        {
          q: 'Чем отличается уборка после дезинфекции?',
          a: 'Мы удаляем остатки дезраствора со всех поверхностей, моем стены, двери, ручки, выключатели, розетки, санузлы и стеклянные перегородки, проветриваем комнаты и проводим финальную проверку.',
        },
        {
          q: 'Можно ли объединить основную уборку с доп. услугами?',
          a: 'Да. Все 12 доп. услуг — от мытья окон, стирки и глажки до разбора вытяжки, чистки швов плитки и химчистки ковров/диванов — можно добавить в калькулятор.',
        },
        {
          q: 'Где вы работаете?',
          a: 'Работаем по Ташкентской области для домов и офисов. Позвоните по номеру +998 95 022 99 11 или напишите в Telegram, чтобы уточнить время выезда.',
        },
        {
          q: 'Как подтверждается итоговая цена?',
          a: 'Калькулятор показывает ориентир в сумах. Точную сумму диспетчер подтверждает до начала уборки после короткого уточнения или фото.',
        },
      ],
    },
    booking: {
      kicker: 'Оформить заявку',
      title: 'Готовы заказать уборку?',
      subtitle:
        'Заполните форму, чтобы получить готовый текст для Telegram или Instagram — либо позвоните напрямую.',
      directTitle: 'Прямые контакты',
      directSubtitle: 'Хотите сначала отправить фото комнат или мебели? Напишите нам напрямую.',
      phoneLabel: 'Телефон',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
      hoursLabel: 'График',
      paymentNote: 'Ташкентская область · Дома и офисы · Гарантия качества',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Сарвар Рахимов',
      phoneInputLabel: 'Номер телефона',
      phonePlaceholder: '+998 95 000 00 00',
      addressLabel: 'Район / адрес (необязательно)',
      addressPlaceholder: 'Улица, дом или ориентир в Ташкентской области',
      serviceLabel: 'Основная услуга',
      dateLabel: 'Удобная дата',
      timeSlotLabel: 'Окно приезда',
      timeSlots: ['09:00 – 10:00', '11:00 – 12:00', '14:00 – 15:00', '17:00 – 18:00'],
      areaLabel: 'Площадь (м²)',
      notesLabel: 'Комментарий (необязательно)',
      notesPlaceholder: 'Этаж, сложные пятна, пожелания…',
      estimatedBanner: 'Прикреплён расчёт:',
      submitBtn: 'Сформировать заявку',
      errors: {
        name: 'Пожалуйста, укажите ваше имя.',
        phone: 'Введите корректный номер телефона Узбекистана (минимум 9 цифр).',
        date: 'Выберите дату уборки.',
      },
      success: {
        title: 'Заявка готова к отправке',
        subtitle:
          'Скопируйте текст или откройте Telegram / Instagram, чтобы отправить заявку в Diamond Cleaning.',
        orderCodeLabel: 'Номер заявки',
        copySummary: 'Скопировать заявку',
        copied: 'Скопировано',
        openTelegram: 'Отправить в Telegram',
        openInstagram: 'Написать в Instagram',
        newRequest: 'Новая заявка',
      },
    },
    footer: {
      tagline:
        'Tozalik — bizning ishmiz. Профессиональная уборка домов и офисов с гарантией качества, доверия и чистоты.',
      servicesHeading: 'Основные услуги',
      companyHeading: 'Навигация',
      hoursHeading: 'Контакты и график',
      regionLine: 'Работаем по Ташкентской области, Узбекистан',
      rights: 'Diamond Cleaning. Все права защищены.',
      langLabel: 'Язык',
    },
  },

  uz: {
    nav: {
      services: 'Xizmatlar',
      addons: "Qo'shimcha",
      results: 'Natijalar',
      estimator: 'Kalkulyator',
      about: 'Biz haqimizda',
      bookCta: 'Buyurtma berish',
    },
    hero: {
      eyebrowRegion: 'Toshkent viloyatlari boʻylab · Uy va ofislar',
      headline: 'Tozalik — bizning ishimiz. Har bir burchakda tartib.',
      subtitle:
        'Uy va ofislar uchun professional klining xizmati. Namli tozalash, dezinfeksiyadan keyingi tozalash, ximchistka va 12 ta qoʻshimcha xizmat.',
      primaryCta: 'Narxni hisoblash va buyurtma',
      secondaryCta: 'Xizmatlarni koʻrish',
      imageAlt: 'Keng oynali va toza polli yorugʻ zamonaviy mehmonxona',
      stats: [
        { value: '2 683', label: 'Instagram obunachilari', context: '@diamond_cleaning.uz · 51 post' },
        { value: '12+', label: "Qo'shimcha xizmat", context: 'Buyurtmaga moslab qoʻshiladi' },
        { value: '9 band', label: 'Aniq chek-list', context: 'Namli va dezinfeksiyadan keyin' },
        { value: 'Kafolat', label: 'Sifat va ishonch', context: 'Yakuniy sifat tekshiruvi bilan' },
      ],
    },
    servicesSection: {
      kicker: 'Asosiy xizmatlar',
      title: 'Uy va ofis uchun tartibli va aniq tozalash dasturlari.',
      subtitle:
        'Har bir xizmat turi aniq chek-list asosida bajariladi — nima yuvilishi va tekshirilishi oldindan maʼlum.',
      viewChecklist: 'Chek-listni koʻrish',
      estimateThis: 'Narxni hisoblash',
      includedLabel: 'Kiritilgan ishlar',
      idealForLabel: 'Tavsiya etiladi',
      close: 'Yopish',
      items: {
        'wet-cleaning': {
          title: 'Namli tozalash',
          shortDesc:
            'Uyingizning har bir burchagida tozalik va tartib: 2 metrgacha chang yigʻish, koʻzgu, tashqi texnika, santexnika, pol, plintus, chiqindi va oshxona yuzalari.',
          durationHint: '3–5 soat · 2–3 mutaxassis',
          rateLabel: "12 000 so'm / m² dan",
          checklistTitle: 'Namli tozalash chek-listi (9 band)',
          idealFor: 'Uy va ofisda muntazam tozalik hamda tartibni saqlash uchun.',
          checklist: [
            'Chang yigʻish — 2 metrgacha balandlikdagi barcha sirtlardan (mebel, devor, deraza tokchalari va boshqalar)',
            'Koʻzgular va shisha sirtlarni tozalash (stollar va vazalar kabi, derazalardan tashqari)',
            'Texnikani faqat tashqaridan yuvish (muzlatgich, plita va kir yuvish mashinasi — ichki qismlarsiz)',
            'Santexnika va binolarni tozalash va yuvish (unitaz, rakovina, vanna va boshqa asboblar)',
            'Pol va plintusdan chang va kirlarni tozalash',
            'Qurilmalardan changni tozalash (kompyuter, televizor va isitish radiatorlari)',
            'Chiqindilarni tozalashdan keyin xonadan konteynerlarga olib chiqish',
            'Pollarni supurish va yuvish',
            'Oshxonaning ishchi yuzasini yuvish (stol usti, plita, rakovina va ovqat tayyorlash sirtlari)',
          ],
        },
        'post-disinfection': {
          title: 'Dezinfeksiyadan keyingi tozalash',
          shortDesc:
            'Barcha sirtlardan dezinfeksiyalovchi eritma qoldiqlarini tozalash, eshik tutqichlari, rozetkalar, sanuzel, oynalar, xonalarni shamollatish va yakuniy tekshiruv.',
          durationHint: '4–6 soat · 2–4 mutaxassis',
          rateLabel: "18 000 so'm / m² dan",
          checklistTitle: 'Dezinfeksiyadan keyingi chek-list (9 band)',
          idealFor: 'Dezinfeksiya yoki zararkunandalarga qarshi ishlovdan keyin.',
          checklist: [
            'Barcha sirtlardan dezinfeksiyalovchi eritma qoldiqlarini tozalash',
            'Pol, devor, eshik va plintuslarni namli tozalash',
            'Mebel, stol usti, deraza raxlari va javonlarni tozalash hamda artish',
            'Eshik tutqichlari, oʻchirgichlar, rozetkalar va koʻp tegilinadigan sirtlarni yuvish',
            'Sanitariya xonalarini professional yuvish vositalaridan foydalangan holda tozalash',
            'Koʻzgular, shisha toʻsiqlar va boshqa shisha sirtlarni yuvish',
            'Gorizontal va vertikal sirtlardan changlarni tozalash',
            'Xonalarni shamollatish (imkoniyat boʻlganda)',
            'Tozalash sifatini yakuniy tekshirish',
          ],
        },
        'upholstery-carpet': {
          title: 'Gilam va mebel ximchistkasi',
          shortDesc:
            'Gilamlar va yumshoq mebellarni yuvuvchi changyutgich yordamida joyida chuqur kimyoviy tozalash.',
          durationHint: '2–4 soat · 1–2 usta',
          rateLabel: "380 000 so'm dan",
          checklistTitle: 'Joyida ximchistka bosqichlari',
          idealFor: 'Divan, gilam, matras va yumshoq stullar uchun.',
          checklist: [
            'Mato va gilam turini ish oldidan tekshirish',
            'Oziq-ovqat, ichimlik va boshqa dogʻlarga ishlov berish',
            'Yuvuvchi changyutgich bilan chuqur ekstraksiya tozalash',
            'Yuvish vositasi qoldiqlarini toʻliq chiqarib tashlash',
            'Hidni kamaytirish va tez qurishga tayyorlash',
          ],
        },
        'kitchen-deep': {
          title: 'Oshxona kliningi',
          shortDesc:
            'Gaz plitasi, stol usti sirtlari, rakovinalar, texnika tashqi va ichki sirtlari, vityajka hamda devor va shiftlarni chuqur tozalash.',
          durationHint: '3–5 soat · 2 mutaxassis',
          rateLabel: "16 000 so'm / m² dan",
          checklistTitle: 'Oshxona kliningi tarkibi',
          idealFor: 'Chuqur yogʻ va kir toʻplangan oshxonalar uchun.',
          checklist: [
            'Mikrotoʻlqinli pech, muzlatgich, gaz plitasi va duxovkani ichki va tashqi yuvish',
            'Havo tortgich (vityajka) ichki sirtini ajratib tozalash, yigʻish va qayta oʻrnatish',
            'Stol usti sirtlari, rakovina, devor va shiftlarni chuqur tozalash',
            'Shkaf yuzalari va tutqichlarni yogʻdan tozalash',
          ],
        },
        'steam-sanitary': {
          title: 'Parli tozalash va sanuzel',
          shortDesc:
            'Butun kvartira boʻyicha parli tozalagichdan kompleks foydalanish, kafel choklarini tozalash va sanuzelni chuqur yuvish.',
          durationHint: '3–5 soat · 2–3 mutaxassis',
          rateLabel: "15 000 so'm / m² dan",
          checklistTitle: 'Bugʻ va sanuzel tarkibi',
          idealFor: 'Yuqori gigiyena talab etiladigan uylar va hammomlar uchun.',
          checklist: [
            'Butun kvartira boʻyicha parli tozalagichdan kompleks foydalanish',
            'Kafel yoki pol choklarini chuqur tozalash',
            'Sanuzelni yuvish va dezinfeksiyaviy tozalash',
            'Sirtlar uchun xavfsiz yuqori haroratli gigiyena',
          ],
        },
      },
    },
    addonsSection: {
      kicker: "12 ta qo'shimcha xizmat",
      title: "Buyurtmangizga kerakli xizmatlarni qo'shing.",
      subtitle:
        "Istalgan qo'shimcha xizmatni tanlab narx kalkulyatoriga bir bosishda qo'shishingiz mumkin.",
      addLabel: "Hisobga qo'shish",
      addedLabel: "Qo'shilgan",
      openEstimator: "Hisobni ko'rish",
      items: {
        windows: {
          title: 'Derazalarni yuvish',
          description: 'Derazalarni yuvish vositalari bilan yuvish va tozalash.',
        },
        'kitchen-deep': {
          title: 'Oshxona kliningi',
          description: 'Gaz plitasi, stol usti sirtlari, rakovinalar, texnika tashqi va ichki sirtlari, devor va shiftlar.',
        },
        ironing: {
          title: 'Kirlarni dazmollash',
          description: "Bug'da dazmollash, quruq kiyim va buyumlarni yuvishdan keyin dazmollash.",
        },
        laundry: {
          title: 'Kirlarni yuvish',
          description: 'Mijoz bilan kelishilgan holda: kirlarni saralash, yuvish va yoyish.',
        },
        'bed-linen': {
          title: 'Yotoq choyshablarini almashtirish',
          description: 'Kir choyshablarni yangisiga almashtirish, ayrim hollarda yuvish va dazmollash.',
        },
        'range-hood': {
          title: 'Havo tortgich (Vityajka)',
          description: "Havo tortgich ichki sirtini ajratib tozalash, yig'ish va qayta o'rnatish.",
        },
        'appliances-inside': {
          title: 'Oshxona texnikalarini ichidan yuvish',
          description: "Mikroto'lqinli pech, muzlatgich, gaz plitasi va duxovka ichki qismi.",
        },
        'carpet-upholstery': {
          title: 'Gilam va yumshoq mebel ximchistkasi',
          description: 'Yuvuvchi changyutgich yordamida joyida kimyoviy tozalash.',
        },
        balcony: {
          title: 'Balkonni tartibga keltirish',
          description: 'Balkon va lojiyani yuvish, changdan tozalash va tartibga keltirish.',
        },
        'tile-grout': {
          title: 'Kafel yoki pol choklarini tozalash',
          description: "Plitka va kafel choklaridagi kirlarni chuqur tozalash.",
        },
        'full-steam': {
          title: 'Parli tozalagich (kompleks)',
          description: "Butun kvartira bo'yicha parli tozalagichdan kompleks foydalanish.",
        },
        'bathroom-wash': {
          title: 'Sanuzelni yuvish',
          description: 'Sanitariya xonasi va santexnikani chuqur yuvish va tozalash.',
        },
      },
    },
    resultsSection: {
      kicker: 'Oldin va keyin',
      title: 'Farqni koʻrish uchun chiziqni suring.',
      subtitle:
        'Chang, yogʻ va yopishqoq izlar tosh, kafel va mebel yuzasiga zarar bermasdan tozalanadi.',
      beforeLabel: 'Oldin · Chang va izlar',
      afterLabel: 'Keyin · Diamond Cleaning',
      sliderHint: 'Chiziqni oʻngga yoki chapga suring',
      casePrimary: {
        meta: 'Uy obyekti · Kompleks tozalash',
        title: 'Oshxona stol usti, pol va pech oynasi yaltiroq holatga keltirildi.',
        summary:
          'Qorongʻi pol kafellari va kvars sirtlardagi chang va izlar tozalandi, ish yakunida chek-list boʻyicha tekshiruv oʻtkazildi.',
        metrics: [
          { value: '135 m²', label: 'Maydon' },
          { value: '6.5 soat', label: 'Ketgan vaqt' },
          { value: '100%', label: 'Tekshirilgan' },
        ],
      },
      caseSecondary: {
        meta: 'Oshxona va yuzalar · Chuqur tozalash',
        title: 'Oshxona oroli, shkaflar va kafel choklarini yangilash.',
        summary:
          'Ovqat tayyorlash joyi yogʻdan tozalandi, oq kvars yuzalar sayqallandi va shisha yuzalar izsiz artildi.',
        metrics: [
          { value: '190 m²', label: 'Umumiy maydon' },
          { value: '5 soat', label: 'Ketgan vaqt' },
          { value: '9 band', label: 'Chek-list' },
        ],
      },
    },
    estimator: {
      kicker: 'Narx kalkulyatori',
      title: 'Buyurtmangiz narxini soniyalar ichida hisoblang.',
      subtitle:
        "Asosiy xizmat, maydon va 12 ta qo'shimcha xizmatdan istalganini tanlang. Aniq narx ish boshlanishidan oldin tasdiqlanadi.",
      serviceLabel: 'Asosiy xizmat',
      propertyLabel: 'Obyekt turi',
      propertyTypes: {
        apartment: 'Kvartira',
        house: 'Hovli / Uy',
        office: 'Ofis',
      },
      areaLabel: 'Maydon',
      bathroomsLabel: 'Hammomlar soni',
      addonsLabel: "Qo'shimcha xizmatlar (12 ta)",
      summaryTitle: 'Taxminiy hisob',
      baseLine: 'Asosiy xizmat',
      bathroomsLine: "Qo'shimcha hammomlar",
      addonsLine: "Tanlangan qo'shimchalar",
      totalRangeLabel: 'Taxminiy summa',
      teamLabel: 'Jamoa',
      specialistsUnit: 'mutaxassis',
      durationLabel: 'Taxminiy vaqt',
      hoursUnit: 'soat',
      note: 'Yakuniy narx Telegram/Instagram orqali surat yuborilganda yoki joyida ish oldidan tasdiqlanadi.',
      applyToBooking: 'Hisobni buyurtmaga qoʻshish',
    },
    aboutProcess: {
      kicker: 'Diamond Cleaning haqida',
      title: 'Sifat, ishonch va tozalik kafolati.',
      bioLead: 'Toshkent viloyatlari boʻylab uy va ofislar uchun professional klining xizmati.',
      bioLines: [
        'Instagram sahifamizda (@diamond_cleaning.uz) 2 683 obunachi bizni kuzatib boradi. Ishimiz aniq chek-listlar, sirtlarga ehtiyotkor munosabat va halol muloqotga asoslanadi.',
        'Namli tozalash, dezinfeksiyadan keyingi tozalash, oshxona kliningi, vityajka tozalash yoki yumshoq mebel ximchistkasi — barcha uskuna bilan kelamiz va yakuniy sifatni siz bilan birga tekshiramiz.',
      ],
      slogan: 'Tozalik — bizning ishmiz',
      stepsHeading: 'Buyurtma jarayoni',
      steps: [
        {
          index: '01',
          title: 'Xizmat tanlash va murojaat',
          desc: 'Saytda kerakli xizmatlarni belgilang yoki @diamond_cleaningg Telegramiga yozib surat yuboring.',
        },
        {
          index: '02',
          title: 'Jamoa uskuna bilan tozalaydi',
          desc: 'Mutaxassislar changyutgich, parli tozalagich va professional vositalar bilan keladi.',
        },
        {
          index: '03',
          title: 'Yakuniy sifat tekshiruvi',
          desc: 'Ish yakunida chek-list boʻyicha tekshiruv oʻtkazamiz va xonalarni shamollatamiz.',
        },
      ],
      pillars: [
        {
          title: 'Sifat',
          desc: 'Namli tozalash, oshxona va dezinfeksiyadan keyingi aniq chek-listlar.',
        },
        {
          title: 'Ishonch',
          desc: 'Telefon, Telegram va Instagram orqali tezkor va ochiq muloqot.',
        },
        {
          title: 'Kafolat',
          desc: 'Har bir buyurtma yakuniy sifat tekshiruvi bilan topshiriladi.',
        },
      ],
    },
    testimonials: {
      kicker: 'Mijozlar fikri',
      title: 'Qayta murojaat qilinadigan natija.',
      items: [
        {
          quote:
            'Dezinfeksiyadan keyin eritma qoldiqlaridan xavotirda edik. Jamoa barcha tutqich, rozetka, pol va deraza tokchalarini yaxshilab yuvib, xonalarni shamollatib berdi.',
          author: 'Dilshod Karimov',
          service: 'Dezinfeksiyadan keyingi tozalash',
        },
        {
          quote:
            'Namli tozalashga vityajka va muzlatgich ichini yuvishni qoʻshdik. Vityajkani haqiqatan ajratib tozalab qayta oʻrnatishdi — oshxona yangiday boʻldi.',
          author: 'Madina Yusupova',
          service: 'Namli + oshxona kliningi',
        },
        {
          quote:
            'Ofisimiz uchun muntazam chaqiramiz. Telegramda tezkor aloqa, vaqtida kelish va shisha toʻsiqlar hamda sanuzellarga eʼtibor juda yoqadi.',
          author: 'Rustam Alimov',
          service: 'Ofis tozalash',
        },
      ],
    },
    faq: {
      kicker: 'Savollar',
      title: 'Buyurtmadan oldin bilish kerak boʻlgan maʼlumotlar.',
      subtitle: 'Chek-list, uskuna va narx tasdiqlash boʻyicha qisqa javoblar.',
      items: [
        {
          q: 'Namli tozalashga nimalar kiradi?',
          a: '9 band: 2 m gacha chang yigʻish, koʻzgu va shisha sirtlar (derazalarsiz), texnikani tashqaridan yuvish, santexnika, pol va plintus, qurilmalar va radiatorlar, chiqindi olib chiqish, pol yuvish va oshxonaning ishchi yuzasi.',
        },
        {
          q: 'Dezinfeksiyadan keyingi tozalash nimasi bilan farq qiladi?',
          a: 'Unda dezinfeksiyalovchi eritma qoldiqlari barcha sirtlardan tozalanadi, eshik tutqichlari, oʻchirgichlar, rozetkalar, sanuzel va shisha toʻsiqlar yuviladi, xona shamollatiladi va yakuniy tekshiruv oʻtkaziladi.',
        },
        {
          q: "Qo'shimcha xizmatlarni birga buyurtma qilsa bo'ladimi?",
          a: "Ha. Deraza yuvish, dazmollash, kir yuvish, vityajka, kafel choklari va mebel ximchistkasi kabi barcha 12 ta qo'shimcha xizmatni kalkulyatorga qo'shish mumkin.",
        },
        {
          q: 'Qaysi hududlarda ishlaysizlar?',
          a: 'Toshkent viloyatlari boʻylab uy va ofislar uchun xizmat koʻrsatamiz. Vaqt va tafsilotlarni aniqlashtirish uchun +998 95 022 99 11 raqamiga qoʻngʻiroq qiling yoki Telegramga yozing.',
        },
        {
          q: 'Yakuniy narx qanday tasdiqlanadi?',
          a: 'Kalkulyator soʻmda taxminiy narx koʻrsatadi. Aniq narx ish boshlanishidan oldin Telegram yoki Instagram orqali qisqa maʼlumot asosida tasdiqlanadi.',
        },
      ],
    },
    booking: {
      kicker: 'Buyurtma berish',
      title: 'Tozalashga buyurtma qoldiring.',
      subtitle:
        'Formani toʻldiring va Telegram yoki Instagramga yuborishga tayyor buyurtma matnini oling — yoki toʻgʻridan-toʻgʻri qoʻngʻiroq qiling.',
      directTitle: 'Bogʻlanish uchun',
      directSubtitle: 'Avval xona yoki mebel suratini yubormoqchimisiz? Bizga bevosita yozing.',
      phoneLabel: 'Telefon',
      instagramLabel: 'Instagram',
      telegramLabel: 'Telegram',
      hoursLabel: 'Ish vaqti',
      paymentNote: 'Toshkent viloyati · Uy va ofislar · Sifat kafolati',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Sarvar Rahimov',
      phoneInputLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 95 000 00 00',
      addressLabel: 'Hudud / manzil (ixtiyoriy)',
      addressPlaceholder: 'Koʻcha, uy yoki moʻljal',
      serviceLabel: 'Asosiy xizmat',
      dateLabel: 'Sana',
      timeSlotLabel: 'Kelish vaqti',
      timeSlots: ['09:00 – 10:00', '11:00 – 12:00', '14:00 – 15:00', '17:00 – 18:00'],
      areaLabel: 'Taxminiy maydon (m²)',
      notesLabel: 'Izoh (ixtiyoriy)',
      notesPlaceholder: 'Qavat, dogʻlar, qoʻshimcha istaklar…',
      estimatedBanner: 'Biriktirilgan hisob:',
      submitBtn: 'Buyurtma matnini tayyorlash',
      errors: {
        name: 'Iltimos, ismingizni kiriting.',
        phone: "To'g'ri telefon raqamini kiriting (kamida 9 raqam).",
        date: 'Iltimos, sanani tanlang.',
      },
      success: {
        title: 'Buyurtma matni tayyor',
        subtitle:
          'Matndan nusxa oling yoki Telegram / Instagram orqali Diamond Cleaning ga yuboring.',
        orderCodeLabel: 'Buyurtma kodi',
        copySummary: 'Nusxa olish',
        copied: 'Nusxa olindi',
        openTelegram: 'Telegram orqali yuborish',
        openInstagram: 'Instagramda yozish',
        newRequest: 'Yangi buyurtma yaratish',
      },
    },
    footer: {
      tagline:
        'Tozalik — bizning ishmiz. Sifat, ishonch va tozalik kafolati bilan uy va ofislar uchun professional klining.',
      servicesHeading: 'Asosiy xizmatlar',
      companyHeading: 'Boʻlimlar',
      hoursHeading: 'Aloqa va ish vaqti',
      regionLine: "Toshkent viloyatlari bo'ylab, O'zbekiston",
      rights: 'Diamond Cleaning. Barcha huquqlar himoyalangan.',
      langLabel: 'Til',
    },
  },
};
