import React, { useCallback, useState } from 'react';
import { Button, StyleSheet, View, Text, FlatList, ActivityIndicator, Image } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { supabase } from '../../lib/supabase';

type Product = {
  id: number;
  title: string;
  price: number;
  image?: string | null;
  description?: string | null;
};

export default function VitrineScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error: dbError } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (dbError) throw dbError;
      setProducts(data || []);
      setError(null);
    } catch (err: any) {
      setError('Ocorreu um erro ao buscar os livros.');
      console.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchProducts();
    }, [])
  );

  const handleBack = () => {
    router.push('/');
  };

  if (loading) {
    return <View style={styles.center}><ActivityIndicator size="large" color="#2e8b57" /></View>;
  }

  if (error) {
    return <View style={styles.center}><Text style={styles.errorText}>{error}</Text></View>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📚 Vitrine de Livros</Text>
        <Button title="Voltar" onPress={handleBack} color="#2e8b57" />
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productContainer}>
            {item.image && <Image source={{ uri: item.image }} style={styles.productImage} />}
            <View style={styles.infoContainer}>
              <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
              {item.description ? (
                <Text style={styles.productDescription} numberOfLines={3}>{item.description}</Text>
              ) : null}
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum livro disponível</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f8f8' },
  header: { padding: 16, backgroundColor: '#92487A', borderBottomWidth: 1, borderBottomColor: '#EAEAEA', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#540863' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', fontSize: 16 },
  emptyText: { textAlign: 'center', fontSize: 14, color: '#92487A', marginTop: 20 },
  productContainer: { flexDirection: 'row', padding: 12, marginVertical: 8, marginHorizontal: 16, backgroundColor: '#ffffff', borderRadius: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.12, shadowRadius: 4, elevation: 2, borderWidth: 1, borderColor: '#EAEAEA' },
  productImage: { width: 90, height: 130, resizeMode: 'cover', marginRight: 12, borderRadius: 8 },
  infoContainer: { flex: 1, justifyContent: 'center' },
  productTitle: { fontSize: 16, fontWeight: '700', color: '#333', marginBottom: 6 },
  productPrice: { fontSize: 18, color: '#540863', fontWeight: '800' },
  productDescription: { fontSize: 14, color: '#7a4b6a', marginTop: 6 },
});