import { describe, it, expect, beforeEach } from 'vitest';
import Backbone from 'backbone';
import AppView from './AppView';
import AppModel from '../../models/AppModel';
import menusData from '../../menus.json';

describe('AppView', () => {
  let model;
  let view;
  let el;

  beforeEach(() => {
    el = document.createElement('div');
    el.id = 'app';
    document.body.appendChild(el);

    model = new AppModel({ menus: menusData.menus });
    view = new AppView({ model, menus: menusData.menus });
  });

  describe('Initialization', () => {
    it('should render app template on initialization', () => {
      expect(el.innerHTML).toBeTruthy();
      expect(el.querySelector('#menu')).toBeTruthy();
      expect(el.querySelector('#tabs')).toBeTruthy();
      expect(el.querySelector('#content')).toBeTruthy();
    });

    it('should create child views for menu, tabs, and content', () => {
      const menuEl = el.querySelector('#menu');
      const tabsEl = el.querySelector('#tabs');
      const contentEl = el.querySelector('#content');
      
      expect(menuEl).toBeTruthy();
      expect(tabsEl).toBeTruthy();
      expect(contentEl).toBeTruthy();
    });
  });

  describe('Rendering', () => {
    it('should render with menus data', () => {
      expect(el.innerHTML).toContain('menu');
    });

    it('should return view instance for chaining', () => {
      const result = view.render();
      expect(result).toBe(view);
    });
  });
});
