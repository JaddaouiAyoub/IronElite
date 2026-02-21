import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Clock, ArrowRight, User, Calendar } from 'lucide-react';
import { blogPosts } from '@/data/mockData';
import { SectionBadge, ScrollReveal, StaggerContainer, StaggerItem } from '@/components/ui';
import { Input } from '@/components/ui/input';

const categories = ['Tous', 'Musculation', 'Nutrition', 'Cardio', 'Mindset', 'Bien-être'];

export function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'Tous' || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );

  return (
    <main className="relative pt-32 pb-20">
      {/* Hero */}
      <section className="relative mb-16">
        <div className="container-premium">
          <div className="text-center max-w-3xl mx-auto">
            <ScrollReveal>
              <SectionBadge text="Blog" className="mb-6" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-heading-1 md:text-display-2 text-white mb-6">
                Conseils & <span className="gradient-text">Inspiration</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-elite-muted">
                Découvrez nos articles experts pour optimiser votre entraînement et votre mode de vie.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="relative mb-12">
        <div className="container-premium">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-elite-muted" />
                <Input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 py-6 bg-white/5 border-white/10 text-white placeholder:text-elite-muted rounded-xl"
                />
              </div>

              {/* Categories */}
              <div className="flex items-center gap-2 flex-wrap">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === category
                      ? 'bg-elite-red text-white'
                      : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'
                      }`}
                    onClick={() => {
                      setActiveCategory(category);
                      setCurrentPage(1);
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {category}
                  </motion.button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Featured Post */}
      {!searchQuery && activeCategory === 'Tous' && currentPage === 1 && (
        <section className="relative mb-16">
          <div className="container-premium">
            <ScrollReveal>
              <motion.div
                className="relative rounded-3xl overflow-hidden group cursor-pointer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div
                    className="h-64 lg:h-auto bg-cover bg-center"
                    style={{
                      backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop')`,
                    }}
                  />
                  <div className="p-8 lg:p-12 bg-elite-dark-secondary">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-elite-red/10 text-elite-red text-xs font-medium">
                        {blogPosts[0].category}
                      </span>
                      <span className="text-elite-muted text-sm flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {blogPosts[0].readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-elite-red transition-colors">
                      {blogPosts[0].title}
                    </h2>
                    <p className="text-elite-muted mb-6">
                      {blogPosts[0].excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full bg-cover bg-center"
                          style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=100&auto=format&fit=crop')`,
                          }}
                        />
                        <div>
                          <div className="text-white text-sm font-medium">{blogPosts[0].author.name}</div>
                          <div className="text-elite-muted text-xs">{blogPosts[0].publishedAt}</div>
                        </div>
                      </div>
                      <span className="text-elite-red flex items-center gap-1 text-sm font-medium">
                        Lire l&apos;article
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* Posts Grid */}
      <section className="relative">
        <div className="container-premium">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {currentPosts.map((post) => (
              <StaggerItem key={post.id}>
                <motion.article
                  className="relative rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden group cursor-pointer h-full"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{
                        backgroundImage: `url('${post.id === '1'
                            ? "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop"
                            : post.id === '2'
                              ? "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=800&auto=format&fit=crop"
                              : post.id === '3'
                                ? "https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=800&auto=format&fit=crop"
                                : post.id === '4'
                                  ? "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop"
                                  : post.id === '5'
                                    ? "https://images.unsplash.com/photo-1549576490-b0b4831ef60a?q=80&w=800&auto=format&fit=crop"
                                    : "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop"
                          }')`,
                      }}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-elite-dark via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-elite-dark/80 backdrop-blur-sm text-xs font-medium text-white border border-white/10">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-sm text-elite-muted">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.publishedAt}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-elite-red transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-elite-muted text-sm mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-elite-muted" />
                        <span className="text-white/70 text-sm">{post.author.name}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-elite-red opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all" />
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Empty State */}
          {currentPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-elite-muted text-lg">Aucun article ne correspond à votre recherche.</p>
              <button
                className="mt-4 text-elite-red hover:underline"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Tous');
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              <motion.button
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white disabled:opacity-30"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </motion.button>

              {[...Array(totalPages)].map((_, i) => (
                <motion.button
                  key={i}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium transition-colors ${currentPage === i + 1
                    ? 'bg-elite-red text-white'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                    }`}
                  onClick={() => setCurrentPage(i + 1)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {i + 1}
                </motion.button>
              ))}

              <motion.button
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-white disabled:opacity-30"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
