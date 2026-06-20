export interface MenuItem {
  name: string;
  price: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  items: MenuItem[];
}
