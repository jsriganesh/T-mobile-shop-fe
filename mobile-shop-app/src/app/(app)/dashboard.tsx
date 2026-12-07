import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '@/constants/colors';
import { SPACING } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons'; // For icons
import Footer from '../components/footer/footer';
import { router } from 'expo-router';

export default function Dashboard() {
  const adminName = "Admin"; // Mock admin name
  const greeting = getGreeting(); // Dynamic greeting based on time of day

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            <Text style={styles.welcome}>Welcome back, {adminName}!</Text>
          </View>
          <View style={styles.headerIcons}>
            <Ionicons name="notifications-outline" size={24} color={COLORS.primaryText} />
            <View style={styles.notificationDot} />
            <Image
              source={{ uri: 'https://via.placeholder.com/40' }} // Mock profile avatar
              style={styles.avatar}
            />
          </View>
        </View>

        {/* New Transaction Banner */}
        <View style={styles.transactionBanner}>
          <Text style={styles.bannerHeading}>Ready for a new transaction?</Text>
          <Text style={styles.bannerSubtitle}>Register a new mobile purchase or exchange.</Text>
          <TouchableOpacity style={styles.newTransactionButton} 
          onPress={()=>{
            router.push('/newTransaction'); 
          }}
          >
            <Text style={styles.newTransactionButtonText}>+ New Transaction</Text>
          </TouchableOpacity>
        </View>

        {/* Statistics Overview */}
        <View style={styles.statisticsGrid}>
          {[
            { title: 'Total Transactions', value: '120', color: COLORS.primaryBlue, icon: 'stats-chart' },
            { title: 'Pending Verification', value: '8', color: COLORS.warning, icon: 'time' },
            { title: 'Verified Transactions', value: '112', color: COLORS.success, icon: 'checkmark-circle' },
            { title: 'Total Customers', value: '85', color: COLORS.purpul, icon: 'people' },
          ].map((stat, index) => (
            <View key={index} style={[styles.statCard, { backgroundColor: stat.color }]}>
              <Ionicons name={stat.icon} size={24} color={COLORS.white} />
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statTitle}>{stat.title}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionHeading}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {[
              { title: 'New Transaction', icon: 'add-circle' },
              { title: 'View Transactions', icon: 'list' },
              { title: 'Pending Verification', icon: 'time' },
            ].map((action, index) => (
              <TouchableOpacity key={index} style={styles.quickActionCard}>
                <Ionicons name={action.icon} size={24} color={COLORS.primaryBlue} />
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Business Summary */}
        <View style={styles.businessSummary}>
          <Text style={styles.sectionHeading}>Today's Business Summary</Text>
          <View style={styles.summaryGrid}>
            {[
              { title: "Today's Transactions", value: '15', icon: 'swap-horizontal' },
              { title: "This Month's Transactions", value: '120', icon: 'calendar' },
              { title: 'Total Purchase Amount', value: '$12,000', icon: 'cash' },
            ].map((summary, index) => (
              <View key={index} style={styles.summaryCard}>
                <Ionicons name={summary.icon} size={24} color={COLORS.primaryBlue} />
                <Text style={styles.summaryValue}>{summary.value}</Text>
                <Text style={styles.summaryTitle}>{summary.title}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.recentTransactions}>
          <View style={styles.recentTransactionsHeader}>
            <Text style={styles.sectionHeading}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {[
            { name: 'John Doe', model: 'iPhone 13', id: 'TX12345', date: '2026-12-07', status: 'Verified' },
            { name: 'Jane Smith', model: 'Samsung S22', id: 'TX12346', date: '2026-12-06', status: 'Pending' },
          ].map((transaction, index) => (
            <View key={index} style={styles.transactionItem}>
              <View>
                <Text style={styles.transactionName}>{transaction.name}</Text>
                <Text style={styles.transactionDetails}>
                  {transaction.model} • {transaction.id} • {transaction.date}
                </Text>
              </View>
              <Text
                style={[
                  styles.transactionStatus,
                  transaction.status === 'Verified' && { color: COLORS.success },
                  transaction.status === 'Pending' && { color: COLORS.warning },
                  transaction.status === 'Rejected' && { color: COLORS.error },
                ]}
              >
                {transaction.status}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Footer */}
      <Footer />
    </SafeAreaView>
  );
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.screenBackground,
  },
  scrollContent: {
    padding: SPACING.four,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.four,
  },
  greeting: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primaryText,
  },
  welcome: {
    fontSize: 14,
    color: COLORS.secondaryText,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationDot: {
    width: 8,
    height: 8,
    backgroundColor: COLORS.error,
    borderRadius: 4,
    position: 'absolute',
    top: 0,
    right: 0,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: SPACING.two,
  },
  transactionBanner: {
    backgroundColor: COLORS.primaryBlue,
    borderRadius: 12,
    padding: SPACING.four,
    marginBottom: SPACING.four,
  },
  bannerHeading: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: COLORS.white,
    marginVertical: SPACING.two,
  },
  newTransactionButton: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingVertical: SPACING.two,
    paddingHorizontal: SPACING.four,
    alignSelf: 'flex-start',
  },
  newTransactionButtonText: {
    color: COLORS.primaryBlue,
    fontWeight: '600',
  },
  statisticsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: SPACING.four,
  },
  statCard: {
    width: '48%',
    borderRadius: 12,
    padding: SPACING.three,
    marginBottom: SPACING.two,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: SPACING.two,
  },
  statTitle: {
    fontSize: 14,
    color: COLORS.white,
  },
  quickActions: {
    marginBottom: SPACING.four,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primaryText,
    marginBottom: SPACING.two,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '30%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.two,
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: 12,
    color: COLORS.primaryText,
    marginTop: SPACING.one,
  },
  businessSummary: {
    marginBottom: SPACING.four,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryCard: {
    width: '30%',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.two,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.primaryText,
    marginTop: SPACING.one,
  },
  summaryTitle: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: 'center',
  },
  recentTransactions: {
    marginBottom: SPACING.four,
  },
  recentTransactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.two,
  },
  viewAll: {
    fontSize: 14,
    color: COLORS.primaryBlue,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: SPACING.two,
    marginBottom: SPACING.two,
  },
  transactionName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primaryText,
  },
  transactionDetails: {
    fontSize: 12,
    color: COLORS.secondaryText,
  },
  transactionStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
});