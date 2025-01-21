import Container from '@/components/commons/Container'
import SafeContainer from '@/components/commons/SafeContainer'
import { Avatar, AvatarImage, HStack, SvgIcon, Text, VStack } from '@/components/ui'
import AlertBadge from '@/components/ui/alert-badge'
import { router } from 'expo-router'
import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native'

export default function () {
  return (
    <SafeContainer>
      <ScrollView>
        <VStack className='gap-6'>
          <HomeHeader />
          <WorkResult />
          <RankTable />
        </VStack>
      </ScrollView>
    </SafeContainer>
  )
}

const HomeHeader = () => {
  return (
    <Container>
      <HStack className='w-full py-3 gap-2 items-center'>
        <Avatar size='md' className='bg-transparent'>
          <AvatarImage
          className='rounded-xl'
          borderRadius={12}
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
            }}
          />
        </Avatar>
        <VStack className='flex-1'>
          <Text className='font-medium text-sm'>
            Minh Trang - trangvm
          </Text>
          <HStack className='items-center'>
            <Text className='text-primary-0 text-xs'>
              Digman
            </Text>
            <Dot />
            <Text className='text-primary-0 text-xs'>
              Salesman
            </Text>
            <Dot />
            <Text className='text-primary-0 text-xs'>
              Leader
            </Text>
          </HStack>
        </VStack>

        <TouchableOpacity onPress={() => router.navigate("/notifications")}>
          <SvgIcon name='notification'/>
          <AlertBadge
            number={99}
            offsetX={30}
          />
        </TouchableOpacity>
      </HStack>
    </Container>
  )
}

const SectionContainer = (props: React.PropsWithChildren<{
  title: string;
  icon: string
}>) => {
  const { icon, title, children } = props;

  return (
    <View>
      <Container>
        <HStack className='gap-2 items-center bg-white p-3 w-fit rounded-tl-xl rounded-tr-xl'>
          <SvgIcon name={icon}/>
          <Text className='text-primary-0 text-xl font-semibold'>
            { title }
          </Text>
        </HStack>
      </Container>

      <View className='bg-white py-6'>
        { children }
      </View>
    </View>
  )
}

const WorkResult = () => {
  return (
    <SectionContainer title='Kết quả công việc' icon='work'>
      <Container className='w-full'>
        <VStack className='gap-5'>
          <HStack>
            <TabButton active={true} text={'Salesman'}/>
            <TabButton active={false} text={'Digman'}/>
          </HStack>

          <VStack className='gap-2'>
            <HStack className='w-full gap-2'>
              <KpiBadge
                color='#2AC6C5'
                text='KPIs'
                metric='12.000.000đ'
                bgColor='#E8F8F4'
                icon='reportKpi'
              />
              <KpiBadge
                color='#356DF1'
                text='Thực tế'
                metric='10.000.000đ'
                bgColor='#EBF5FF'
                icon='reportReality'
              />
            </HStack>
            <HStack className='w-full gap-2'>
              <KpiBadge
                color='#EF6A85'
                text='Còn thiếu'
                metric='2.000.000đ'
                bgColor='#FFF3FC'
                icon='reportMissing'
              />
              <KpiBadge
                color='#3CC081'
                text='KPIs đạt'
                metric='80%'
                bgColor='#E8F8F4'
                icon='reportSuccess'
              />
            </HStack>
            <HStack className='w-full gap-2'>
              <KpiBadge
                color='#2AC6C5'
                bgColor='#CCD6DA4D'
                text='Khách thuê'
                metric='50'
                icon='reportCustomers'
              />
              <KpiBadge
                color='#FF971A'
                bgColor='#FFF7ED'
                text='Cơ hội'
                metric='60'
                icon='reportLead'
              />
            </HStack>
            <HStack className='w-full gap-2'>
              <KpiBadge
                text='Cơ hội thành công'
                metric='50'
                color='#356DF1'
                bgColor='#EBF5FF'
                icon='reportOpportunity'
              />
              <KpiBadge
                text='Công việc'
                metric='60'
                color='#00597F'
                bgColor='#CCD6DA4D'
                icon='reportWork'
              />
            </HStack>

            <View className='rounded-xl bg-[#CCD6DA] p-4'>
              <HStack className='gap-3 items-center'>
                <View className='bg-white rounded-full h-full items-center justify-center' style={{aspectRatio: 1}}>
                  <SvgIcon name='wallet' />
                </View>
                <VStack className='flex-1'>
                  <Text className='text-primary-0 text-xl font-semibold'>
                    20.849.000đ
                  </Text>
                  <Text className='text-xs'>
                    Thu nhập tạm tính
                  </Text>
                </VStack>
                <SvgIcon name='info' variant='circleOutline' color='#00597F'/>
                <View></View>
              </HStack>
            </View>
          </VStack>
        </VStack>
      </Container>
    </SectionContainer>
  )
}

const RankTable = () => {
  const data = [
    {
      rank: 1,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }, {
      rank: 2,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }, {
      rank: 3,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }, {
      rank: 4,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }, {
      rank: 5,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }, {
      rank: 6,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    },
    {
      rank: 0,
      name: '...',
      address: '...',
      value: '...',
    },
    {
      myrank: true,
      rank: 15,
      name: 'Nguyễn Đức Anh',
      address: 'Ngân Hà / Bình Thạnh / Q7',
      value: '15.000.000đ',
    }
  ]

  return (
    <SectionContainer title='Bảng xếp hạng' icon='award'>
      <Container className='w-full'>
        <VStack className='gap-5'>
          <HStack>
            <TabButton active={true} text={'Salesman'}/>
            <TabButton active={false} text={'Digman'}/>
          </HStack>

          <HStack className='gap-2'>
            <SvgIcon name='work' />
            <Text>
              <Text className='text-primary-0'>
                Bạn đang đứng ở vị trí thứ&nbsp;
              </Text>
              <Text className='text-primary-0 font-medium'>
                15/50&nbsp;
              </Text>
              <Text className='text-primary-0'>
                Salesman
              </Text>
            </Text>
          </HStack>

          <FlatList
            data={data}
            renderItem={({ item, index,  }) => {
              const textClass = item.myrank ? 'text-white' : 'text-primary-0';
              const bgColor = item.myrank ? '#2AC6C5' : (item.rank % 2 == 1 ? '#F8F5F1' : 'transparent');
              return (
                <HStack className='items-center' style={{
                  backgroundColor: bgColor,
                }}>
                  <View className='px-1 w-6 items-center'>
                    { item.rank == 1 &&
                      <SvgIcon name='work'/>
                    }
                    { item.rank == 2 &&
                      <SvgIcon name='work'/>
                    }
                    { item.rank == 3 &&
                      <SvgIcon name='work'/>
                    }
                    { item.rank == 0 &&
                      <Text className={`text-xs ${textClass}`}>...</Text>
                    }
                    { item.rank >=4 &&
                      <Text className={`text-xs ${textClass}`}>{item.rank}</Text>
                    }
                  </View>
                  <Text className={`text-xs ${textClass} px-2 py-3 flex-1`}>{ item.name }</Text>
                  <Text className={`text-xs ${textClass} px-2 py-3 flex-1`} numberOfLines={1} ellipsizeMode={'tail'}>{ item.address }</Text>
                  <Text className={`text-xs ${textClass} px-2 py-3`}>{ item.value }</Text>
                </HStack>
              )
            }}
          />
        </VStack>
      </Container>
    </SectionContainer>
  )
}

const KpiBadge = (props: {
  text: string;
  metric: string;
  color: string;
  bgColor: string;
  icon: string;
}) => {
  const { text, metric, color, bgColor, icon } = props;

  return (
    <HStack className='py-3 pr-3 flex-1 rounded-lg' style={{
      backgroundColor: bgColor
    }}>
      <VStack className='flex-1 gap-1 border-l-2 pl-3' style={{
        borderLeftColor: color,
      }}>
        <Text className='text-xs'>{text}</Text>
        <Text className='font-medium' style={{color}}>{metric}</Text>
      </VStack>
      <VStack className='rounded-xl items-center justify-center' style={{backgroundColor: '#0000000D', aspectRatio: 1}}>
        <View style={{width: 32, height: 32}}>
          <SvgIcon name={icon} width={'100%'} height={'100%'}/>
        </View>
      </VStack>
    </HStack>
  )
}

const TabButton = (props: { text: string; active: boolean }) => {
  const { active, text } = props;

  return (
    <TouchableOpacity className={`px-4 py-3 ${ active ? 'bg-primary-0' : ''} rounded-xl`}>
      <Text className={`${active ? 'text-white' : 'text-text-extra'}`}>
        { text }
      </Text>
    </TouchableOpacity>
  )
}

const Dot = () => {
  return (
    <View style={{width: 4, height: 4}} className='bg-primary-0 rounded-full mx-1'/>
  )
}