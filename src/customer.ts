
import { loadShop } from "./lib/load-shop.ts";
import { mountBasketWidget } from "./widget/basket-widget.ts";

const root = document.querySelector<HTMLElement>("main");

if (root) {
  loadShop().then((shop) => {
    if (!shop.ok) {
      root.textContent = `Sorry, the products did not load (${shop.message}).`;
      return;
    }

    mountBasketWidget(document.body, shop.data.products);
  }).catch((error: unknown) => {
    root.textContent = `Sorry, the basket could not load (${String(error)}).`;
  });
}
