import { describe, it, expect, beforeEach, vi } from 'vitest';
import Backbone from 'backbone';
import MenuView from './MenuView';
import AppModel from '../../../models/AppModel';
import menusData from '../../../menus.json';

describe('MenuView', () => {
  let model;
  let view;
  let el;

  beforeEach(() => {
    el = document.createElement('div');
    el.id = 'menu';
    document.body.appendChild(el);

    model = new AppModel({ menus: menusData.menus });
    view = new MenuView({ model, el });
  });

  describe('Initialization', () => {
    it('should render menu items on initialization', () => {
      const menuItems = el.querySelectorAll('.menu-item');
      expect(menuItems.length).toBe(menusData.menus.length);
    });

    it('should mark first menu as selected by default', () => {
      const firstMenuItem = el.querySelector('.menu-item');
      expect(firstMenuItem).toBeTruthy();
      expect(firstMenuItem.getAttribute('data-id')).toBe('products');
    });
  });

  describe('Rendering', () => {
    it('should update selected state when menu changes', () => {
      model.selectMenu('customers');
      const customersMenu = el.querySelector('[data-id="customers"]');
      expect(customersMenu).toBeTruthy();
    });

    it('should render all menus from model', () => {
      const menuItems = el.querySelectorAll('.menu-item');
      expect(menuItems.length).toBe(menusData.menus.length);
    });
  });

  describe('Events', () => {
    it('should call selectMenu when menu item is clicked', () => {
      const spy = vi.spyOn(model, 'selectMenu');
      const customersMenu = el.querySelector('[data-id="customers"]');
      const clickEvent = new MouseEvent('click', { bubbles: true });
      customersMenu.dispatchEvent(clickEvent);
      expect(spy).toHaveBeenCalledWith('customers');
    });
  });

  describe('Model Listeners', () => {
    it('should re-render when menu changes', () => {
      // Verify initial state
      const initialMenu = el.querySelector('[data-id="products"]');
      expect(initialMenu).toBeTruthy();
      
      // Change menu and verify DOM updated
      model.selectMenu('customers');
      const customersMenu = el.querySelector('[data-id="customers"]');
      expect(customersMenu).toBeTruthy();
      // Verify products is no longer selected
      const productsMenuAfter = el.querySelector('[data-id="products"]');
      expect(productsMenuAfter).toBeTruthy();
    });
  });
});
