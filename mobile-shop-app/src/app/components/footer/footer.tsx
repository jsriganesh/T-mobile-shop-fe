
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';

import { COLORS } from '@/constants/colors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSelectedFooterValue } from '@/features/footer/footerSlice';

const footerOptions = [
  {
    label: 'Home',
    key: 'home',
    icon: 'home-outline',
    activeIcon: 'home',
    navigateTo: '/(app)/dashboard',
  },
  {
    label: 'Transactions',
    key: 'transactions',
    icon: 'receipt-outline',
    activeIcon: 'receipt',
    navigateTo: '/(app)/transactions',
  },
  {
    label: 'Customers',
    key: 'customers',
    icon: 'people-outline',
    activeIcon: 'people',
    navigateTo: '/(app)/customers',
  },
  {
    label: 'Profile',
    key: 'profile',
    icon: 'person-outline',
    activeIcon: 'person',
    navigateTo: '/(app)/settings',
  },
] as const;

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const selectedFooterOption = useAppSelector(
    state => state.footer.selectedFooterOption
  );

  const handleNavigation = (
    key: string,
    navigateTo: string
  ) => {
    dispatch(setSelectedFooterValue(key));
    router.replace(navigateTo as never);
  };

  return (
    <View style={styles.container}>
      {footerOptions.map(option => {
        const isActive =
          pathname === option.navigateTo ||
          selectedFooterOption === option.key;

        return (
          <TouchableOpacity
            key={option.key}
            onPress={() =>
              handleNavigation(option.key, option.navigateTo)
            }
            style={[
              styles.footerItem,
              isActive && styles.activeItem,
            ]}
          >
            <Ionicons
              name={isActive ? option.activeIcon : option.icon}
              size={22}
              color={
                isActive ? COLORS.primaryBlue : COLORS.white
              }
            />

            {isActive && (
              <Text style={styles.activeLabel}>
                {option.label}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: COLORS.primaryBlue,
    marginHorizontal: 12,
    marginVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerItem: {
    minWidth: 48,
    height: 42,
    paddingHorizontal: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  activeItem: {
    backgroundColor: COLORS.white,
  },
  activeLabel: {
    color: COLORS.primaryBlue,
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '600',
  },
});
