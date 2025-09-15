import React, { forwardRef, useCallback, useMemo} from 'react';
import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import { BottomSheetBackdrop,BottomSheetModal, BottomSheetView, useBottomSheetModal } from '@gorhom/bottom-sheet';
import Colors from '@/constants/Colors';
import Iconicons from '@/constants/Colors';
import { Link } from 'expo-router';

export type Ref = BottomSheetModal;

const BottomSheet = forwardRef<Ref>((props, ref) =>{
  const snapPoints = useMemo(() => ['50%'], []);
  const renderBackdrop = useCallback((props: any) =>
    <BottomSheetBackdrop appearsOnIndex={0} disappearsOnIndex={-1} {...props} />, [])
  const { dismiss } = useBottomSheetModal();
  return (
    <BottomSheetModal 
    ref={ref} 
    snapPoints={snapPoints}
    backdropComponent={renderBackdrop}
    overDragResistanceFactor={0}
    handleIndicatorStyle={{display: 'none'}}
    backgroundStyle={{backgroundColor : Colors.lightGrey, borderRadius: 0}}
    >

        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.toggle}>
          <TouchableOpacity style={{styles.toogleButton, styles.toogleActive}}>
            <Text style={styles.activeText}>Entrega</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{styles.toogleButton, styles.toogleInactive}}>
            <Text style={styles.inactiveText}>Retirada</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subheader}>Minha localização</Text>
          <Link href={'/'} asChild>
          <TouchableOpacity style={styles.item}>
            <Ionicons name="location-oitline" size={20} color={Colors.medium} />
            <Text style={{ flex: 1}}>Localização atual</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.primary} />
          </TouchableOpacity>
          </Link>


          <TouchableOpacity onPress={ () => dismiss() }>
          <Text>Fechar</Text>
          </TouchableOpacity>
        </BottomSheetView>
    </BottomSheetModal>
    
  )
});

export default BottomSheet

const styles = StyleSheet.create({
  contentContainer: {
    alignItems: 'center',
    height: '100%',
  },
})
