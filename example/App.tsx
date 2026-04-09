/**
 * Example usage of react-native-payvessel
 * TypeScript Example App
 */
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  TextInput,
} from 'react-native';
import PayvesselCheckout, { 
  PaymentChannel, 
  PayvesselSuccessResponse, 
  PayvesselErrorResponse 
} from 'react-native-payvessel';

// Use your test API key here
const API_KEY = 'PVTESTKEY-XXXXXXXXXXXXXXXXXXXX';

const App: React.FC = () => {
  const [showCheckout, setShowCheckout] = useState<boolean>(false);
  const [amount, setAmount] = useState<string>('1000');
  const [email, setEmail] = useState<string>('customer@example.com');
  const [name, setName] = useState<string>('John Doe');
  const [lastResult, setLastResult] = useState<string | null>(null);

  const handleSuccess = (response: PayvesselSuccessResponse): void => {
    console.log('Payment successful:', response);
    setLastResult(`✅ Success! Ref: ${response.reference || 'N/A'}`);
    Alert.alert(
      'Payment Successful',
      `Reference: ${response.reference || 'N/A'}\nTransaction ID: ${response.transactionId || 'N/A'}`
    );
    setShowCheckout(false);
  };

  const handleError = (error: PayvesselErrorResponse): void => {
    console.error('Payment error:', error);
    setLastResult(`❌ Error: ${error.message}`);
    Alert.alert('Payment Error', error.message);
  };

  const handleClose = (): void => {
    console.log('Checkout closed');
    setShowCheckout(false);
  };

  const handlePayment = (): void => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount');
      return;
    }
    if (!email) {
      Alert.alert('Invalid Email', 'Please enter an email address');
      return;
    }
    if (!name) {
      Alert.alert('Invalid Name', 'Please enter a customer name');
      return;
    }
    setShowCheckout(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Payvessel Demo</Text>
          <Text style={styles.headerSubtitle}>React Native TypeScript</Text>
        </View>

        {/* Form Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Details</Text>
          
          <Text style={styles.label}>Customer Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="customer@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Customer Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="John Doe"
          />

          <Text style={styles.label}>Amount (NGN)</Text>
          <TextInput
            style={styles.input}
            value={amount}
            onChangeText={setAmount}
            placeholder="1000"
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.button} onPress={handlePayment}>
            <Text style={styles.buttonText}>
              Pay ₦{parseFloat(amount || '0').toLocaleString()}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Result Display */}
        {lastResult && (
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Last Transaction</Text>
            <Text style={styles.resultText}>{lastResult}</Text>
          </View>
        )}

        {/* Features */}
        <View style={styles.featuresCard}>
          <Text style={styles.featuresTitle}>Supported Channels</Text>
          <View style={styles.featuresRow}>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🏦</Text>
              <Text style={styles.featureText}>Bank Transfer</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>💳</Text>
              <Text style={styles.featureText}>Card Payment</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Payvessel Checkout Modal */}
      <PayvesselCheckout
        visible={showCheckout}
        apiKey={API_KEY}
        customerEmail={email}
        customerPhoneNumber="08012345678"
        amount={parseFloat(amount)}
        currency="NGN"
        customerName={name}
        channels={[PaymentChannel.BANK_TRANSFER, PaymentChannel.CARD]}
        metadata={{
          order_id: `ORDER-${Date.now()}`,
          product: 'Demo Payment',
          app: 'react-native-payvessel-example',
        }}
        onSuccess={handleSuccess}
        onError={handleError}
        onClose={handleClose}
        showHeader={true}
        headerTitle="Complete Payment"
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  button: {
    backgroundColor: '#4361ee',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: '#e8f5e9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2e7d32',
    marginBottom: 4,
  },
  resultText: {
    fontSize: 14,
    color: '#1b5e20',
  },
  featuresCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 12,
    textAlign: 'center',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  featureItem: {
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
  },
});

export default App;
