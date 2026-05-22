import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../theme/theme';

export function Surface({ children, style }) {
  return <View style={[styles.surface, style]}>{children}</View>;
}

export function Pill({ label, tone = 'warm' }) {
  const toneStyle =
    tone === 'dark' ? styles.pillDark
    : tone === 'light' ? styles.pillLight
    : tone === 'success' ? styles.pillSuccess
    : tone === 'danger' ? styles.pillDanger
    : styles.pillWarm;
  const textStyle =
    tone === 'dark' ? styles.pillTextDark
    : tone === 'success' ? styles.pillTextSuccess
    : tone === 'danger' ? styles.pillTextDanger
    : styles.pillTextWarm;

  return (
    <View style={[styles.pill, toneStyle]}>
      <Text style={[styles.pillText, textStyle]}>{label}</Text>
    </View>
  );
}

export function SectionHeader({ eyebrow, title, action, onAction }) {
  return (
    <View style={styles.sectionHeader}>
      <View>
        {eyebrow ? <Text style={styles.sectionEyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {action ? (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.sectionAction}>{action}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function AuthHeader({ title, subtitle }) {
  return (
    <View style={styles.authHero}>
      <View style={styles.authBadge}>
        <Text style={styles.authBadgeText}>MS</Text>
      </View>
      <Text style={styles.authTitle}>{title}</Text>
      <Text style={styles.authSubtitle}>{subtitle}</Text>
    </View>
  );
}

export function SearchBar({ placeholder = 'Rechercher un produit, une boutique...', onPress }) {
  return (
    <TouchableOpacity style={styles.searchBar} onPress={onPress} activeOpacity={0.85}>
      <Ionicons name="search-outline" size={18} color={THEME.muted} style={styles.searchIcon} />
      <Text style={styles.searchPlaceholder}>{placeholder}</Text>
    </TouchableOpacity>
  );
}

export function InputField({
  label,
  icon,
  secureEntry = false,
  style,
  ...inputProps
}) {
  const [hidden, setHidden] = useState(secureEntry);

  return (
    <View style={[styles.inputWrapper, style]}>
      {label ? <Text style={styles.inputLabel}>{label}</Text> : null}
      <View style={styles.inputRow}>
        {icon ? (
          <View style={styles.inputIconBox}>
            <Ionicons name={icon} size={18} color={THEME.muted} />
          </View>
        ) : null}
        <TextInput
          style={[styles.input, icon && styles.inputWithIcon, secureEntry && styles.inputWithEye]}
          placeholderTextColor={THEME.placeholder}
          secureTextEntry={hidden}
          {...inputProps}
        />
        {secureEntry ? (
          <TouchableOpacity style={styles.eyeButton} onPress={() => setHidden(!hidden)}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={18} color={THEME.muted} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

export function PrimaryButton({ label, onPress, style, textStyle, disabled }) {
  return (
    <TouchableOpacity
      style={[styles.primaryButton, disabled && styles.primaryButtonDisabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
    >
      <Text style={[styles.primaryButtonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function SecondaryButton({ label, onPress, style, textStyle }) {
  return (
    <TouchableOpacity style={[styles.secondaryButton, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={[styles.secondaryButtonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function GhostButton({ label, onPress, style, textStyle }) {
  return (
    <TouchableOpacity style={[styles.ghostButton, style]} onPress={onPress} activeOpacity={0.85}>
      <Text style={[styles.ghostButtonText, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function StatItem({ value, label, accent }) {
  return (
    <View style={styles.statItem}>
      <Text style={[styles.statValue, accent && { color: accent }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function Divider({ label }) {
  if (!label) return <View style={styles.dividerLine} />;
  return (
    <View style={styles.dividerRow}>
      <View style={styles.dividerLine} />
      <Text style={styles.dividerLabel}>{label}</Text>
      <View style={styles.dividerLine} />
    </View>
  );
}

const styles = StyleSheet.create({
  surface: {
    backgroundColor: THEME.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME.line,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  pill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pillWarm: { backgroundColor: '#F4DABB' },
  pillDark: { backgroundColor: 'rgba(255,255,255,0.16)' },
  pillLight: { backgroundColor: '#F7EEE2' },
  pillSuccess: { backgroundColor: THEME.successLight },
  pillDanger: { backgroundColor: THEME.dangerLight },
  pillText: { fontSize: 12, fontWeight: '700' },
  pillTextWarm: { color: THEME.primaryDark },
  pillTextDark: { color: '#FFF8F1' },
  pillTextSuccess: { color: THEME.success },
  pillTextDanger: { color: THEME.danger },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  sectionEyebrow: {
    color: THEME.primary,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.8,
    marginBottom: 4,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.3,
  },
  sectionAction: {
    color: THEME.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  authHero: {
    paddingTop: 36,
    paddingBottom: 28,
  },
  authBadge: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: THEME.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  authBadgeText: {
    color: '#FFF5EB',
    fontSize: 17,
    fontWeight: '800',
  },
  authTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.5,
  },
  authSubtitle: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 24,
    color: THEME.muted,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.line,
    paddingHorizontal: 14,
    paddingVertical: 13,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchPlaceholder: {
    color: THEME.placeholder,
    fontSize: 14,
    flex: 1,
  },
  inputWrapper: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.line,
    backgroundColor: THEME.panel,
    overflow: 'hidden',
  },
  inputIconBox: {
    width: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    height: 52,
    fontSize: 15,
    color: THEME.text,
    paddingHorizontal: 16,
  },
  inputWithIcon: {
    paddingHorizontal: 4,
  },
  inputWithEye: {
    paddingRight: 0,
  },
  eyeButton: {
    width: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    height: 54,
    borderRadius: 18,
    backgroundColor: THEME.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: THEME.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  primaryButtonDisabled: {
    backgroundColor: THEME.line,
    shadowOpacity: 0,
    elevation: 0,
  },
  primaryButtonText: {
    color: '#FFF6EC',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  secondaryButton: {
    borderRadius: 14,
    backgroundColor: THEME.secondary,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#F5F6F1',
    fontSize: 13,
    fontWeight: '800',
  },
  ghostButton: {
    borderRadius: 14,
    backgroundColor: THEME.primaryBg,
    paddingHorizontal: 14,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostButtonText: {
    color: THEME.primaryDark,
    fontSize: 13,
    fontWeight: '800',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: '#FFF9F0',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    marginTop: 3,
    fontWeight: '600',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: THEME.line,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 16,
  },
  dividerLabel: {
    color: THEME.muted,
    fontSize: 13,
    fontWeight: '600',
  },
});
