import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, KeyboardAvoidingView, Platform, Modal, Image, Pressable } from 'react-native';
import { router } from 'expo-router';

const ADMIN_PASSWORD = '1234'; // Senha fixa para área administrativa

export default function LoginScreen() {
  const [adminPassword, setAdminPassword] = useState('');
  const [showAdminModal, setShowAdminModal] = useState(false); 

  const handleClientAccess = () => {
    router.push('/admin');
  };

  const handleAdminPasswordCheck = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      Alert.alert('Sucesso', 'Acesso concedido à área administrativa!');
      setAdminPassword('');
      setShowAdminModal(false);
      router.push('/explore');
    } else {
      Alert.alert('Acesso Negado', 'Senha incorreta. Tente novamente.');
      setAdminPassword('');
    }
  };

  const handleAdminCancel = () => {
    setAdminPassword('');
    setShowAdminModal(false);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        {/* Logo grande */}
        <View style={styles.logoContainer}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
        </View>

        {/* Título e Subtítulo */}
        <Text style={styles.title}>Cantinho{'\n'}da{'\n'}Leitura</Text>
        <Text style={styles.subtitle}>Um cantinho fofo para seus livros queridos 💕</Text>

        {/* Botões */}
        <View style={styles.buttonsContainer}>
          <Pressable style={styles.btnClient} onPress={handleClientAccess}>
            <Text style={styles.btnClientText}>📖 ENTRAR COMO CLIENTE</Text>
          </Pressable>

          <Pressable style={styles.btnAdmin} onPress={() => setShowAdminModal(true)}>
            <Text style={styles.btnAdminText}>🔐 ÁREA ADMINISTRATIVA</Text>
          </Pressable>
        </View>
      </View>

      {/* Modal para inserir senha de admin */}
      <Modal
        visible={showAdminModal}
        transparent
        animationType="fade"
        onRequestClose={handleAdminCancel}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Acesso Administrativo</Text>
            <Text style={styles.modalSubtitle}>Digite a senha de acesso</Text>

            <TextInput
              style={styles.input}
              placeholder="Senha"
              secureTextEntry
              value={adminPassword}
              onChangeText={setAdminPassword}
              placeholderTextColor="#ccc"
            />

            <View style={styles.modalButtons}>
              <Pressable style={{ backgroundColor: '#540863', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }} onPress={handleAdminPasswordCheck}>
                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>Entrar</Text>
              </Pressable>
              <Pressable style={{ backgroundColor: '#EAEAEA', paddingVertical: 12, borderRadius: 10, alignItems: 'center' }} onPress={handleAdminCancel}>
                <Text style={{ color: '#666', fontWeight: '800', fontSize: 16 }}>Cancelar</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFD3D5', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16 },
  content: { width: '100%', maxWidth: 380, alignItems: 'center' },
  logoContainer: { marginBottom: 20, alignItems: 'center' },
  logo: { width: 120, height: 120, borderRadius: 16, backgroundColor: '#FFC4E1', padding: 8 },
  title: { fontSize: 44, fontWeight: '900', textAlign: 'center', marginBottom: 12, color: '#540863', lineHeight: 50 },
  subtitle: { fontSize: 15, color: '#92487A', textAlign: 'center', marginBottom: 32, fontWeight: '500' },
  buttonsContainer: { width: '100%', gap: 12 },
  btnClient: { backgroundColor: '#540863', paddingVertical: 16, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  btnClientText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  btnAdmin: { backgroundColor: '#92487A', paddingVertical: 16, paddingHorizontal: 16, borderRadius: 12, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  btnAdminText: { color: '#fff', fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.5)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { width: '85%', backgroundColor: '#FFD3D5', padding: 24, borderRadius: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 6, elevation: 5 },
  modalTitle: { fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 8, color: '#540863' },
  modalSubtitle: { fontSize: 14, color: '#92487A', textAlign: 'center', marginBottom: 20 },
  input: { backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 10, marginBottom: 16, borderWidth: 1, borderColor: '#E49BA6' },
  modalButtons: { marginTop: 4, gap: 10 },
});
