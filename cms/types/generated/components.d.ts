import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksCareer extends Struct.ComponentSchema {
  collectionName: 'components_blocks_careers';
  info: {
    displayName: 'career';
  };
  attributes: {
    data: Schema.Attribute.Relation<'oneToMany', 'api::career.career'>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksContact extends Struct.ComponentSchema {
  collectionName: 'components_blocks_contacts';
  info: {
    displayName: 'contact';
  };
  attributes: {
    formPlaceholders: Schema.Attribute.Component<
      'elements.contact-placeholders',
      true
    >;
  };
}

export interface BlocksFeatureExamples extends Struct.ComponentSchema {
  collectionName: 'components_blocks_feature_examples';
  info: {
    displayName: 'feature-examples';
  };
  attributes: {
    data: Schema.Attribute.Component<'shared.code', true>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksHero extends Struct.ComponentSchema {
  collectionName: 'components_blocks_heroes';
  info: {
    displayName: 'hero';
  };
  attributes: {
    featureFlags: Schema.Attribute.Component<'elements.display-options', false>;
    mainTechnologies: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology.technology'
    >;
  };
}

export interface BlocksProject extends Struct.ComponentSchema {
  collectionName: 'components_blocks_projects';
  info: {
    displayName: 'project';
  };
  attributes: {
    projects: Schema.Attribute.Relation<'oneToMany', 'api::project.project'>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksService extends Struct.ComponentSchema {
  collectionName: 'components_blocks_services';
  info: {
    displayName: 'service';
  };
  attributes: {
    data: Schema.Attribute.Component<'shared.basic-elements', true>;
    domains: Schema.Attribute.Component<'shared.basic-elements', true>;
    title: Schema.Attribute.String;
  };
}

export interface BlocksSkill extends Struct.ComponentSchema {
  collectionName: 'components_blocks_skills';
  info: {
    displayName: 'skills';
  };
  attributes: {
    data: Schema.Attribute.Component<'elements.skill-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface ElementsContactPlaceholders extends Struct.ComponentSchema {
  collectionName: 'components_elements_contact_placeholders';
  info: {
    displayName: 'contact-placeholders';
  };
  attributes: {
    content: Schema.Attribute.String;
    cta: Schema.Attribute.Component<'elements.cta', false>;
    label: Schema.Attribute.String;
  };
}

export interface ElementsCta extends Struct.ComponentSchema {
  collectionName: 'components_elements_ctas';
  info: {
    displayName: 'cta';
  };
  attributes: {
    idleLabel: Schema.Attribute.String;
    inProgressLabel: Schema.Attribute.String;
  };
}

export interface ElementsDisplayOptions extends Struct.ComponentSchema {
  collectionName: 'components_elements_display_options';
  info: {
    displayName: 'display-options';
  };
  attributes: {
    showBio: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showUserCV: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showUserLinks: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface ElementsProfileContact extends Struct.ComponentSchema {
  collectionName: 'components_elements_profile_contacts';
  info: {
    displayName: 'profile-contact';
  };
  attributes: {
    contactType: Schema.Attribute.String;
    group: Schema.Attribute.Enumeration<['SocialNetwork', 'Contact']>;
    link: Schema.Attribute.String;
  };
}

export interface ElementsSkillItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_skill_items';
  info: {
    displayName: 'skill-item';
  };
  attributes: {
    experience: Schema.Attribute.Blocks;
    name: Schema.Attribute.String;
    slugs: Schema.Attribute.Component<'shared.basic-elements', true>;
    technologies: Schema.Attribute.Relation<
      'oneToMany',
      'api::technology.technology'
    >;
  };
}

export interface LayoutFooter extends Struct.ComponentSchema {
  collectionName: 'components_layout_footers';
  info: {
    displayName: 'footer';
  };
  attributes: {
    contact: Schema.Attribute.Component<'blocks.contact', false>;
    copyrightText: Schema.Attribute.Text;
    featureFlags: Schema.Attribute.Component<'elements.display-options', false>;
  };
}

export interface LayoutHeader extends Struct.ComponentSchema {
  collectionName: 'components_layout_headers';
  info: {
    displayName: 'header';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    navlinks: Schema.Attribute.Component<'shared.nav-link', true>;
  };
}

export interface SharedBasicElements extends Struct.ComponentSchema {
  collectionName: 'components_shared_basic_elements';
  info: {
    displayName: 'basic-elements';
  };
  attributes: {
    element: Schema.Attribute.String;
  };
}

export interface SharedCode extends Struct.ComponentSchema {
  collectionName: 'components_shared_codes';
  info: {
    displayName: 'code';
  };
  attributes: {
    content: Schema.Attribute.RichText;
    featureName: Schema.Attribute.String;
    fileName: Schema.Attribute.String;
    language: Schema.Attribute.String;
  };
}

export interface SharedNavLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_links';
  info: {
    displayName: 'nav-link';
  };
  attributes: {
    label: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blocks.career': BlocksCareer;
      'blocks.contact': BlocksContact;
      'blocks.feature-examples': BlocksFeatureExamples;
      'blocks.hero': BlocksHero;
      'blocks.project': BlocksProject;
      'blocks.service': BlocksService;
      'blocks.skill': BlocksSkill;
      'elements.contact-placeholders': ElementsContactPlaceholders;
      'elements.cta': ElementsCta;
      'elements.display-options': ElementsDisplayOptions;
      'elements.profile-contact': ElementsProfileContact;
      'elements.skill-item': ElementsSkillItem;
      'layout.footer': LayoutFooter;
      'layout.header': LayoutHeader;
      'shared.basic-elements': SharedBasicElements;
      'shared.code': SharedCode;
      'shared.nav-link': SharedNavLink;
    }
  }
}
