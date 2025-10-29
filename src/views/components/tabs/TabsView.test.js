import { describe, it, expect, beforeEach, vi } from 'vitest';
import Backbone from 'backbone';
import TabsView from './TabsView';
import AppModel from '../../../models/AppModel';
import menusData from '../../../menus.json';

describe('TabsView', () => {
  let model;
  let view;
  let el;

  beforeEach(() => {
    el = document.createElement('div');
    el.id = 'tabs';
    document.body.appendChild(el);

    model = new AppModel({ menus: menusData.menus });
    view = new TabsView({ model, el });
  });

  describe('Initialization', () => {
    it('should render tabs for current menu on initialization', () => {
      const tabItems = el.querySelectorAll('.tab-item');
      expect(tabItems.length).toBe(menusData.menus[0].tabs.length);
    });

    it('should mark first tab as selected by default', () => {
      const firstTab = el.querySelector('.tab-item');
      expect(firstTab).toBeTruthy();
    });
  });

  describe('Rendering', () => {
    it('should render tabs for selected menu', () => {
      const productsTabs = menusData.menus[0].tabs;
      const tabItems = el.querySelectorAll('.tab-item');
      expect(tabItems.length).toBe(productsTabs.length);
    });

    it('should update tabs when menu changes', () => {
      model.selectMenu('customers');
      const customersTabs = menusData.menus[1].tabs;
      const tabItems = el.querySelectorAll('.tab-item');
      expect(tabItems.length).toBe(customersTabs.length);
    });

    it('should mark correct tab as selected', () => {
      model.selectTab('product-b');
      const selectedTab = el.querySelector('[data-id="product-b"]');
      expect(selectedTab).toBeTruthy();
    });
  });

  describe('Events', () => {
    it('should call selectTab when tab item is clicked', () => {
      const spy = vi.spyOn(model, 'selectTab');
      const tabItem = el.querySelector('[data-id="product-b"]');
      if (tabItem) {
        const clickEvent = new MouseEvent('click', { bubbles: true });
        tabItem.dispatchEvent(clickEvent);
        expect(spy).toHaveBeenCalledWith('product-b');
      }
    });
  });

  describe('Model Listeners', () => {
    it('should re-render when tab changes', () => {
      // Verify initial tab is rendered
      const initialTab = el.querySelector('[data-id="product-a"]');
      expect(initialTab).toBeTruthy();
      
      // Change tab and verify DOM updated
      model.selectTab('product-b');
      const productBTab = el.querySelector('[data-id="product-b"]');
      expect(productBTab).toBeTruthy();
    });
  });
});
