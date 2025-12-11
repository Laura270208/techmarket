import React, { useState, useEffect } from 'react'
import { SafeAreaView, StyleSheet, View, Text, TextInput, Button,
ScrollView, Alert, Keyboard, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
// Importamos novamente nossa instância do Supabase.
import { supabase } from '../../lib/supabase';
import { router } from 'expo-router';

export default function ProductManagementScreen() {
// Estados para cada campo do formulário. Cada um controla um TextInput.
const [productId, setProductId] = useState('');
const [title, setTitle] = useState('');
const [price, setPrice] = useState('');
const [description, setDescription] = useState('');
const [image, setImage] = useState('');
const [products, setProducts] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

// Função utilitária para limpar todos os campos do formulário e fechar o teclado.
const clearForm = () => {
setProductId('');
setTitle('');
setPrice('');
setDescription('');
setImage('');
Keyboard.dismiss();
};

const fetchProducts = async () => {
  setLoading(true);
  try {
    const { data, error: dbError } = await supabase.from('products').select('*').order('id', { ascending: true });
    if (dbError) throw dbError;
    setProducts(data || []);
    setError(null);
  } catch (err: any) {
    console.error('Erro ao buscar livros:', err.message ?? err);
    setError('Erro ao buscar livros do banco.');
  } finally {
    setLoading(false);
  }
};

useEffect(() => { fetchProducts(); }, []);
// Função para ADICIONAR um novo produto. Corresponde ao "INSERT".
const handleAddProduct = async () => {
// Validação simples para garantir que os campos não estão vazios.
if (!title || !price || !description || !image) {
Alert.alert('Atencao', 'Preencha todos os campos para adicionar um livro.');
return;
}
 // Validação do preço
 const priceNumber = parseFloat(price);
 if (Number.isNaN(priceNumber)) { Alert.alert('Atenção', 'Preço inválido. Use apenas números.'); return; }
// Chamada ao Supabase para inserir um novo registro na tabela 'products'.
try {
  const payload = { title: title.trim(), price: priceNumber, description: description.trim(), image: image.trim() };
  console.log('Inserting payload into Supabase:', payload);
  const { data, error } = await supabase.from('products').insert([payload]);
  console.log('Supabase insert result:', { data, error });
  if (error) throw error;
  Alert.alert('Sucesso', 'Livro adicionado!');
  clearForm();
  fetchProducts();
} catch (err: any) {
  console.error('Erro ao adicionar livro:', err.message ?? err);
  Alert.alert('Erro', err.message ?? 'Falha ao adicionar livro.');
}
};

const handleUpdateProduct = async () => {
const updateObject: { title ?:string, price?: number, description?:
string, image?: string } = {};
if (title) updateObject.title = title;
if (price) updateObject.price = parseFloat(price);
if (description) updateObject.description = description;
if (image) updateObject.image = image;
if (Object.keys(updateObject).length === 0) { Alert.alert('Atenção',
'Preencha pelo menos um campo para atualizar.'); return; }

// Chamada ao Supabase para atualizar um registro ...
try {
  // Trim strings and ensure numbers
  if (updateObject.title) updateObject.title = String(updateObject.title).trim();
  if (updateObject.description) updateObject.description = String(updateObject.description).trim();
  if (updateObject.image) updateObject.image = String(updateObject.image).trim();
  const idToUpdate = Number(productId);
  console.log('Updating id', idToUpdate, 'with', updateObject);
  const { data, error } = await supabase
    .from('products')
    .update(updateObject)
    .eq('id', idToUpdate);
  if (error) throw error;
  Alert.alert('Sucesso', 'Livro atualizado!');
  clearForm();
  fetchProducts();
} catch (err: any) {
  console.error('Erro ao atualizar livro:', err.message ?? err);
  Alert.alert('Erro', err.message ?? 'Falha ao atualizar livro.');
}
};

// Função para DELETAR um produto. Corresponde ao "DELETE".
const handleDeleteProduct = async () => {
if (!productId) { Alert.alert('Atenção', 'Insira o ID do livro para deletar.');
return; }
try {
  const idToDelete = Number(productId);
  console.log('Deleting id', idToDelete);
  const { data, error } = await supabase.from('products').delete().eq('id', idToDelete);
  if (error) throw error;
  Alert.alert('Sucesso', 'Livro deletado!');
  clearForm();
  fetchProducts();
} catch (err: any) {
  console.error('Erro ao deletar livro:', err.message ?? err);
  Alert.alert('Erro', err.message ?? 'Falha ao deletar livro.');
}
};

function handleLogout(){
router.push("/");
}

return (
    <View style={styles.container}>
        <View style={styles.headerBar}>
          <Text style={styles.headerTitle}>🔧 Cantinho da Leitura — Painel</Text>
          <Button
            title='Logout'
            onPress={handleLogout}
            color='#DC3545'
          />
        </View>

        {/* Lista de livros para seleção rápida (preenche o formulário) */}
        {loading ? (
          <ActivityIndicator size="large" color="#540863" style={{ margin: 12 }} />
        ) : error ? (
          <Text style={{ textAlign: 'center', color: 'red', margin: 12 }}>{error}</Text>
        ) : (
          <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            style={{ maxHeight: 260 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.listItem}
                onPress={() => {
                  setProductId(String(item.id));
                  setTitle(item.title || '');
                  setPrice(item.price != null ? String(item.price) : '');
                  setDescription(item.description || '');
                  setImage(item.image || '');
                }}
              >
                {item.image ? <Image source={{ uri: item.image }} style={styles.listImage} /> : null}
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '700' }}>{item.title}</Text>
                  <Text style={{ color: '#92487A' }}>R$ {Number(item.price).toFixed(2)}</Text>
                </View>
              </TouchableOpacity>
            )}
            ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#999', margin: 12 }}>Nenhum livro cadastrado</Text>}
          />
        )}

<ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
<Text style={styles.header}>Formulário de Gerenciamento</Text>
{/* Cada TextInput está ligado a uma variável de estado e a sua função de atualização. */}
<TextInput style={styles.input} placeholder="ID do Livro (para Editar/Deletar)"
value={productId} onChangeText={setProductId} keyboardType="numeric" />
<TextInput style={styles.input} placeholder="Título do Livro"
value={title} onChangeText={setTitle} />
<TextInput style={styles.input} placeholder="Preço" value={price} onChangeText={setPrice}
keyboardType="numeric" />
<TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
placeholder="Descrição" value={description} onChangeText={setDescription} multiline />
<TextInput style={styles.input} placeholder="URL da Capa do Livro"
value={image} onChangeText={setImage} keyboardType="url" autoCapitalize="none" />
<View style={styles.buttonContainer}>
{/* Cada botão chama a função de manipulação de dados correspondente. */}
<Button title="➕ Adicionar Livro" onPress={handleAddProduct} color="#540863" />
<Button title="✏️ Atualizar Livro" onPress={handleUpdateProduct}
color="#92487A" />
<Button title="🗑️ Deletar Livro" onPress={handleDeleteProduct}
color="#dc3545" />
<Button title="🔄 Limpar Formulário" onPress={clearForm} color="gray" />
</View>
</ScrollView>
</View>
);
};

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: '#EED7CE' },
headerBar: { padding: 16, backgroundColor: '#FFC4E1', borderBottomWidth: 1, borderBottomColor: '#EAEAEA', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
headerTitle: { fontSize: 20, fontWeight: '800', color: '#FF87CA' },
header: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#ddd' },
form: { padding: 20, flexGrow: 1 },
input: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 10,
borderRadius: 8, marginBottom: 15, borderWidth: 1, borderColor: '#EAEAEA' },
buttonContainer: { marginTop: 10, gap: 10 },
 listItem: { flexDirection: 'row', padding: 10, marginHorizontal: 12, marginVertical: 6, backgroundColor: '#fff', borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#EAEAEA' },
 listImage: { width: 56, height: 78, resizeMode: 'cover', marginRight: 10, borderRadius: 6 },
});