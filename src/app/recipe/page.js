import Navbar from '@/components/Navbar';
import RecipeSearch from '@/components/RecipeSearch';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Recipe Search - MasakYuk',
  description: 'Temukan resep sehat dari bahan yang kamu miliki.',
};

export default function RecipePage() {
  return (
    <main>
      <Navbar />
      <RecipeSearch />
      <Footer />
    </main>
  );
}
