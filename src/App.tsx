import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';
import { useRouter } from '@/context';
import { CartPage } from '@/pages/CartPage';
import { CatalogPage } from '@/pages/CatalogPage';
import { FaqRulesPage } from '@/pages/FaqRulesPage';
import { HomePage } from '@/pages/HomePage';
import { ProductPage } from '@/pages/ProductPage';

export function App() {
  const { route } = useRouter();

  const renderPage = () => {
    switch (route.name) {
      case 'catalog':
        return <CatalogPage />;
      case 'product':
        return <ProductPage />;
      case 'cart':
        return <CartPage />;
      case 'faq':
        return <FaqRulesPage initialTab="faq" />;
      case 'rules':
        return <FaqRulesPage initialTab="rules" />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  // Stable key per page view (preserving HomePage mount across /#anchor jumps)
  const routeKey =
    route.name === 'product' ? `product:${route.slug ?? ''}` : route.name;

  return (
    <Layout>
      <motion.div
        key={routeKey}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        {renderPage()}
      </motion.div>
    </Layout>
  );
}

export default App;
