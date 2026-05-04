import React, {useState} from 'react';
import {
  Modal,
  PermissionsAndroid,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {Camera, CameraType} from 'react-native-camera-kit';
import {SurfaceCard} from '../components/SurfaceCard';
import {theme} from '../theme';

type ScanStatus = 'idle' | 'ready' | 'scanned';

type TokenDetails = {
  citizenId: string;
  litersRequested: string;
  plateNumber: string;
  pumpId: string;
  remainingAfter: string;
  stationName: string;
  timestamp: string;
  tokenId: string;
};

const verificationChecks = [
  'Citizen identity linked',
  'Vehicle plate matched to token',
  'Remaining quota available',
  'Station token integrity valid',
];

const mockToken: TokenDetails = {
  citizenId: '42301-*******-7',
  litersRequested: '8.50L',
  plateNumber: 'LEA-1234',
  pumpId: 'Pump 04',
  remainingAfter: '11.50L',
  stationName: 'PSO Blue Area Station',
  timestamp: '26 Mar 2026 - 06:42 PM',
  tokenId: 'QR-PAK-2048-A91',
};

async function requestCameraPermission() {
  if (Platform.OS !== 'android') {
    return true;
  }

  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.CAMERA,
  );

  return result === PermissionsAndroid.RESULTS.GRANTED;
}

function ApprovedTokenDetail({
  onBack,
  token,
}: {
  onBack: () => void;
  token: TokenDetails;
}) {
  return (
    <View>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>Scan Another Token</Text>
      </Pressable>

      <SurfaceCard>
        <Text style={styles.detailLabel}>APPROVED TOKEN DETAIL</Text>
        <Text style={styles.detailTitle}>{token.plateNumber}</Text>
        <Text style={styles.detailSubtitle}>{token.stationName}</Text>

        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusPillText}>Verified and ready for dispense</Text>
        </View>

        <View style={styles.detailGrid}>
          <View style={styles.detailCell}>
            <Text style={styles.detailCellLabel}>CITIZEN ID</Text>
            <Text style={styles.detailCellValue}>{token.citizenId}</Text>
          </View>
          <View style={styles.detailCell}>
            <Text style={styles.detailCellLabel}>REQUESTED</Text>
            <Text style={styles.detailCellValue}>{token.litersRequested}</Text>
          </View>
          <View style={styles.detailCell}>
            <Text style={styles.detailCellLabel}>PUMP</Text>
            <Text style={styles.detailCellValue}>{token.pumpId}</Text>
          </View>
          <View style={styles.detailCell}>
            <Text style={styles.detailCellLabel}>AFTER SALE</Text>
            <Text style={styles.detailCellValue}>{token.remainingAfter}</Text>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <Text style={styles.timelineLabel}>TOKEN ID</Text>
          <Text style={styles.timelineValue}>{token.tokenId}</Text>
          <Text style={styles.timelineMeta}>{token.timestamp}</Text>
        </View>

        <View style={styles.checkList}>
          {verificationChecks.map(item => (
            <View key={item} style={styles.checkRow}>
              <View style={styles.checkDot} />
              <Text style={styles.checkText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.approvalRow}>
          <Pressable style={styles.rejectButton}>
            <Text style={styles.rejectText}>Reject Token</Text>
          </Pressable>
          <Pressable style={styles.approveButton}>
            <Text style={styles.approveText}>Confirm Dispatch</Text>
          </Pressable>
        </View>
      </SurfaceCard>
    </View>
  );
}

export function ScannerSection() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isCameraVisible, setIsCameraVisible] = useState(false);
  const [scanStatus, setScanStatus] = useState<ScanStatus>('idle');
  const [tokenDetails, setTokenDetails] = useState<TokenDetails | null>(null);

  const handleOpenScanner = async () => {
    const granted = await requestCameraPermission();
    setHasPermission(granted);

    if (granted) {
      setScanStatus('ready');
      setIsCameraVisible(true);
    }
  };

  const handleReadCode = (event: {
    codeStringValue?: string;
    nativeEvent?: {codeStringValue?: string};
  }) => {
    const codeValue = event.nativeEvent?.codeStringValue ?? event.codeStringValue;

    if (!codeValue) {
      return;
    }

    setTokenDetails({...mockToken, tokenId: codeValue});
    setScanStatus('scanned');
    setIsCameraVisible(false);
  };

  const handleSimulateScan = () => {
    setHasPermission(true);
    setTokenDetails(mockToken);
    setScanStatus('scanned');
  };

  if (scanStatus === 'scanned' && tokenDetails) {
    return (
      <ApprovedTokenDetail
        token={tokenDetails}
        onBack={() => {
          setScanStatus('idle');
          setTokenDetails(null);
        }}
      />
    );
  }

  return (
    <View>
      <SurfaceCard>
        <Text style={styles.sectionLead}>Pump-Side QR Verification</Text>
        <Text style={styles.sectionBody}>
          Scan the citizen QR, decode the redemption packet, and check approval
          before the pump starts dispensing.
        </Text>

        <View style={styles.scannerStage}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.cornerTopLeft]} />
            <View style={[styles.corner, styles.cornerTopRight]} />
            <View style={[styles.corner, styles.cornerBottomLeft]} />
            <View style={[styles.corner, styles.cornerBottomRight]} />
            <Text style={styles.scanText}>Citizen QR</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Pressable onPress={handleOpenScanner} style={styles.actionPrimary}>
            <Text style={styles.actionPrimaryText}>Open Camera Scanner</Text>
          </Pressable>
          <Pressable onPress={handleSimulateScan} style={styles.actionSecondary}>
            <Text style={styles.actionSecondaryText}>Simulate Scan</Text>
          </Pressable>
        </View>

        <View style={styles.permissionCard}>
          <Text style={styles.permissionTitle}>Scanner Status</Text>
          <Text style={styles.permissionText}>
            {hasPermission === null
              ? 'Camera permission has not been requested yet.'
              : hasPermission
                ? 'Camera access granted. Ready to scan live QR tokens.'
                : 'Camera permission denied. Scanner cannot open until access is granted.'}
          </Text>
        </View>
      </SurfaceCard>

      <SurfaceCard>
        <Text style={styles.packetLabel}>HOW THIS FLOW WORKS</Text>
        <Text style={styles.packetTitle}>Station verification sequence</Text>

        <View style={styles.checkList}>
          {verificationChecks.map(item => (
            <View key={item} style={styles.checkRow}>
              <View
                style={[
                  styles.checkDotMuted,
                  scanStatus === 'ready' ? styles.checkDotActive : null,
                ]}
              />
              <Text style={styles.checkText}>{item}</Text>
            </View>
          ))}
        </View>
      </SurfaceCard>

      <Modal visible={isCameraVisible} animationType="slide" onRequestClose={() => setIsCameraVisible(false)}>
        <View style={styles.cameraModal}>
          <Camera
            style={StyleSheet.absoluteFill}
            cameraType={CameraType.Back}
            scanBarcode
            showFrame
            onReadCode={handleReadCode}
          />

          <View style={styles.cameraOverlayTop}>
            <Text style={styles.cameraOverlayTitle}>Scan Citizen QR</Text>
            <Text style={styles.cameraOverlaySubtitle}>
              Align the QR inside the frame for instant token verification.
            </Text>
          </View>

          <Pressable
            style={styles.cameraCloseButton}
            onPress={() => setIsCameraVisible(false)}>
            <Text style={styles.cameraCloseText}>Close Scanner</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLead: {
    color: '#556152',
    fontSize: 14,
    fontWeight: '800',
  },
  sectionBody: {
    color: '#6C766A',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  scannerStage: {
    marginTop: 16,
    borderRadius: 22,
    backgroundColor: '#123A19',
    padding: 16,
  },
  scanFrame: {
    height: 220,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(216, 238, 213, 0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderColor: '#D7EDD4',
  },
  cornerTopLeft: {
    top: 18,
    left: 18,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  cornerTopRight: {
    top: 18,
    right: 18,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  cornerBottomLeft: {
    bottom: 18,
    left: 18,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  cornerBottomRight: {
    bottom: 18,
    right: 18,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  scanText: {
    color: '#D7EDD4',
    fontSize: 18,
    fontWeight: '900',
  },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  actionPrimary: {
    flex: 1,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: '#D4EED1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  actionPrimaryText: {
    color: '#205026',
    fontSize: 13,
    fontWeight: '900',
  },
  actionSecondary: {
    flex: 1,
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: '#F1F1EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionSecondaryText: {
    color: '#495348',
    fontSize: 13,
    fontWeight: '800',
  },
  permissionCard: {
    marginTop: 16,
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#F1F1EC',
  },
  permissionTitle: {
    color: '#2D382B',
    fontSize: 13,
    fontWeight: '900',
  },
  permissionText: {
    color: '#6C766A',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  packetLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  packetTitle: {
    color: theme.colors.textPrimary,
    fontSize: 20,
    fontWeight: '900',
    marginTop: 6,
  },
  checkList: {
    marginTop: 16,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  checkDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.greenDark,
    marginRight: 10,
  },
  checkDotMuted: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#C4C9C0',
    marginRight: 10,
  },
  checkDotActive: {
    backgroundColor: theme.colors.greenDark,
  },
  checkText: {
    color: '#556052',
    fontSize: 13,
    fontWeight: '700',
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#E2EEDD',
    marginBottom: 12,
  },
  backButtonText: {
    color: theme.colors.greenDark,
    fontSize: 12,
    fontWeight: '800',
  },
  detailLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.9,
  },
  detailTitle: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },
  detailSubtitle: {
    color: '#6B7468',
    fontSize: 13,
    marginTop: 6,
  },
  statusPill: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: '#D7EFD6',
    marginTop: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.greenDark,
    marginRight: 8,
  },
  statusPillText: {
    color: theme.colors.greenDark,
    fontSize: 12,
    fontWeight: '800',
  },
  detailGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  detailCell: {
    width: '50%',
    paddingRight: 10,
    marginBottom: 12,
  },
  detailCellLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  detailCellValue: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 8,
  },
  timelineCard: {
    borderRadius: 16,
    backgroundColor: '#F1F1EC',
    padding: 14,
    marginTop: 6,
  },
  timelineLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  timelineValue: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 8,
  },
  timelineMeta: {
    color: '#687169',
    fontSize: 12,
    marginTop: 6,
  },
  approvalRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  rejectButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: '#FBECE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  rejectText: {
    color: theme.colors.red,
    fontSize: 14,
    fontWeight: '900',
  },
  approveButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: theme.colors.greenDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  approveText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: '900',
  },
  cameraModal: {
    flex: 1,
    backgroundColor: theme.colors.dark,
  },
  cameraOverlayTop: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    borderRadius: 20,
    backgroundColor: 'rgba(18, 32, 20, 0.76)',
    padding: 16,
  },
  cameraOverlayTitle: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  cameraOverlaySubtitle: {
    color: '#D7E8D4',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  cameraCloseButton: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 36,
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: 'rgba(252,251,248,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraCloseText: {
    color: theme.colors.textPrimary,
    fontSize: 15,
    fontWeight: '900',
  },
});
