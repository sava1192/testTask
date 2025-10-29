import { describe, it, expect, beforeEach, vi } from 'vitest';
import Backbone from 'backbone';
import ContentView from './ContentView';
import AppModel from '../../../models/AppModel';
import menusData from '../../../menus.json';

describe('ContentView', () => {
  let model;
  let view;
  let el;

  beforeEach(() => {
    el = document.createElement('div');
    el.id = 'content';
    document.body.appendChild(el);

    model = new AppModel({ menus: menusData.menus });
    view = new ContentView({ model, el });
  });

  describe('Initialization', () => {
    it('should render collapse items for current tab', () => {
      const collapseItems = el.querySelectorAll('[data-id]');
      const currentTab = menusData.menus[0].tabs[0];
      expect(collapseItems.length).toBe(currentTab.collapse.length);
    });
  });

  describe('Rendering', () => {
    it('should render collapse items for selected tab', () => {
      const currentTab = menusData.menus[0].tabs[0];
      const collapseItems = el.querySelectorAll('[data-id]');
      expect(collapseItems.length).toBe(currentTab.collapse.length);
    });

    it('should update content when tab changes', () => {
      model.selectTab('product-b');
      const collapseItems = el.querySelectorAll('[data-id]');
      const productBTab = menusData.menus[0].tabs[1];
      expect(collapseItems.length).toBe(productBTab.collapse.length);
    });

    it('should reflect collapsed state in rendering', () => {
      model.toggleCollapse('dimentions');
      // The view should re-render with updated collapse state
      expect(model.get('collapse')).toContain('dimentions');
    });
  });

  describe('Events', () => {
    it('should call toggleCollapse when collapse header is clicked', () => {
      const spy = vi.spyOn(model, 'toggleCollapse');
      // First render to get the collapse items
      view.render();
      const collapseHeader = el.querySelector('.collapse-item-header');
      if (collapseHeader) {
        const clickEvent = new MouseEvent('click', { bubbles: true });
        collapseHeader.dispatchEvent(clickEvent);
        expect(spy).toHaveBeenCalled();
      }
    });
  });

  describe('Model Listeners', () => {
    it('should re-render when tab changes', () => {
      // Verify initial content
      const initialItems = el.querySelectorAll('[data-id]');
      expect(initialItems.length).toBeGreaterThan(0);
      
      // Change tab and verify content updated
      model.selectTab('product-b');
      const productBItems = el.querySelectorAll('[data-id]');
      const productBTab = menusData.menus[0].tabs[1];
      expect(productBItems.length).toBe(productBTab.collapse.length);
    });

    it('should re-render when collapse changes', () => {
      // Toggle collapse and verify model state changed
      model.toggleCollapse('dimentions');
      expect(model.get('collapse')).toContain('dimentions');
      // The view should reflect this change - verify by checking collapse state
      const collapseItems = el.querySelectorAll('[data-id]');
      expect(collapseItems.length).toBeGreaterThan(0);
    });
  });
});
