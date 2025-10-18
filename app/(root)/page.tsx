import { Metadata } from 'next';

import ProductList from '@/components/shared/product/product-list';
import { getLatestProducts } from '@/lib/actions/product.actions';

export const metadata: Metadata = {
  title: 'Home',
};

const HomePage = async () => {
  const products = await getLatestProducts();

  return (
    <>
      <ProductList data={products} title="Featured Products" />
    </>
  );
};

export default HomePage;
