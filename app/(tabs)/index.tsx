import Header from "@/components/header";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  ArrowRight,
  Brain,
  CheckCircle,
  Shield,
  Sparkles,
  Star,
  Zap,
} from "lucide-react-native";
import { useRef, useState } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const BANNERS = [
  {
    id: 1,
    icon: Brain,
    accent: "#6C63FF",
    tag: "AI-Powered",
    title: "Smart Analysis",
    subtitle:
      "Our expert system analyzes your interests, skills, and goals using 70+ weighted rules.",
  },
  {
    id: 2,
    icon: Star,
    accent: "#FF6584",
    tag: "Personalized",
    title: "Top Recommendations",
    subtitle:
      "Get tailored top 3 specialization recommendations based on your unique profile.",
  },
  {
    id: 3,
    icon: Zap,
    accent: "#43E97B",
    tag: "Transparent",
    title: "Explainable AI",
    subtitle:
      "Understand exactly WHY each specialization was recommended with clear explanations.",
  },
  {
    id: 4,
    icon: Shield,
    accent: "#38F9D7",
    tag: "Secure",
    title: "Data Privacy",
    subtitle:
      "Your responses are processed securely and never stored or shared with third parties.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Answer Questions",
    subtitle: "Complete a quick 15-question survey about your interests, skills, and career goals.",
    icon: "📝",
    color: "#6C63FF",
  },
  {
    number: "02",
    title: "AI Analysis",
    subtitle: "Our expert system evaluates your answers using a comprehensive knowledge base.",
    icon: "🤖",
    color: "#FF6584",
  },
  {
    number: "03",
    title: "Get Results",
    subtitle: "Receive your personalized top 3 recommendations with detailed explanations.",
    icon: "🎯",
    color: "#43E97B",
  },
];

const CARD_WIDTH = width - 48;
const CARD_GAP = 12;

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerScrollRef = useRef<ScrollView>(null);
  const router = useRouter();

  const handleBannerScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    const index = Math.round(x / (CARD_WIDTH + CARD_GAP));
    setActiveIndex(index);
  };

  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <Header title="Advisor" showBell showLogo showSearch />
      <LinearGradient
        colors={["#0d2118", "#0b3d2e", "#0d2118"]}
        className="flex-1">
        <ScrollView
          className="flex-1 px-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 32 }}>

          {/* ── Hero ── */}
          <View className=" gap-3 mt-6">
            <Text style={{ color: "#fff", fontSize: 46, fontWeight: "800", lineHeight: 42 }}>
              Find Your{"\n"}
              <Text style={{ color: "#f59e0b" }}>Perfect Path</Text>
            </Text>

            <Text style={{ color: "#8899aa", fontSize: 14, lineHeight: 22 }}>
              Our intelligent system analyzes your interests, skills, and goals
              to provide personalized academic recommendations.
            </Text>
          </View>

          {/* ── Banner Carousel ── */}
          <View style={{ marginTop: 32, gap: 12 }}>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700", paddingHorizontal: 0 }}>
              Why Choose Us
            </Text>

            <ScrollView
              ref={bannerScrollRef}
              horizontal
              pagingEnabled={false}
              decelerationRate="fast"
              snapToInterval={CARD_WIDTH + CARD_GAP}
              snapToAlignment="start"
              showsHorizontalScrollIndicator={false}
              onScroll={handleBannerScroll}
              scrollEventThrottle={16}
              contentContainerStyle={{ gap: CARD_GAP }}>
              {BANNERS.map((banner) => {
                const Icon = banner.icon;
                return (
                  <View
                    key={banner.id}
                    style={{
                      width: CARD_WIDTH,
                      height: 190,
                      borderRadius: 20,
                      backgroundColor: "#0f2d1f",
                      borderWidth: 1,
                      borderColor: banner.accent + "35",
                      overflow: "hidden",
                      padding: 20,
                      justifyContent: "space-between",
                    }}>
                    
                    <View
                      style={{
                        position: "absolute",
                        top: -50,
                        right: -50,
                        width: 170,
                        height: 170,
                        borderRadius: 85,
                        backgroundColor: banner.accent + "15",
                      }}
                    />

                    
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          backgroundColor: banner.accent + "20",
                          borderRadius: 20,
                          paddingHorizontal: 10,
                          paddingVertical: 4,
                          gap: 5,
                        }}>
                        <View
                          style={{
                            width: 6, height: 6, borderRadius: 3,
                            backgroundColor: banner.accent,
                          }}
                        />
                        <Text style={{ color: banner.accent, fontSize: 11, fontWeight: "600" }}>
                          {banner.tag}
                        </Text>
                      </View>
                      <View
                        style={{
                          width: 40, height: 40, borderRadius: 12,
                          backgroundColor: banner.accent + "20",
                          justifyContent: "center", alignItems: "center",
                        }}>
                        <Icon size={20} color={banner.accent} />
                      </View>
                    </View>

                    
                    <View style={{ gap: 5 }}>
                      <Text style={{ color: "#fff", fontSize: 17, fontWeight: "700", letterSpacing: -0.3 }}>
                        {banner.title}
                      </Text>
                      <Text style={{ color: "#8899aa", fontSize: 12, lineHeight: 17 }} numberOfLines={2}>
                        {banner.subtitle}
                      </Text>
                    </View>

                    
                    <TouchableOpacity
                      onPress={() => router.push("/(tabs)/start")}
                      activeOpacity={0.8}
                      style={{
                        flexDirection: "row", alignItems: "center",
                        alignSelf: "flex-start",
                        backgroundColor: banner.accent + "18",
                        borderWidth: 1, borderColor: banner.accent + "55",
                        borderRadius: 100,
                        paddingHorizontal: 14, paddingVertical: 7,
                        gap: 6,
                      }}>
                      <Sparkles size={13} color={banner.accent} />
                      <Text style={{ color: banner.accent, fontSize: 12, fontWeight: "600" }}>
                        Start Assessment
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </ScrollView>

            
            <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 6 }}>
              {BANNERS.map((_b, i) => (
                <View
                  key={i}
                  style={{
                    width: activeIndex === i ? 22 : 6,
                    height: 6, borderRadius: 3,
                    backgroundColor: activeIndex === i ? BANNERS[activeIndex].accent : "#2a4a38",
                  }}
                />
              ))}
            </View>
          </View>

          {/* ── How It Works ── */}
          <View style={{ marginTop: 36, gap: 16 }}>
            <View style={{ gap: 4 }}>
              <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
                How It Works
              </Text>
              <Text style={{ color: "#8899aa", fontSize: 13 }}>
                3 simple steps to find your perfect path
              </Text>
            </View>

            
            <View style={{ gap: 12 }}>
              {STEPS.map((step, index) => (
                <View
                  key={index}
                  style={{
                    flexDirection: "row",
                    alignItems: "flex-start",
                    backgroundColor: "#0f2d1f",
                    borderRadius: 16,
                    borderWidth: 1,
                    borderColor: step.color + "30",
                    padding: 16,
                    gap: 14,
                  }}>
                  
                  <View
                    style={{
                      width: 44, height: 44, borderRadius: 22,
                      backgroundColor: step.color + "20",
                      borderWidth: 1.5, borderColor: step.color + "50",
                      justifyContent: "center", alignItems: "center",
                      flexShrink: 0,
                    }}>
                    <Text style={{ color: step.color, fontSize: 13, fontWeight: "800" }}>
                      {step.number}
                    </Text>
                  </View>

                  
                  <View style={{ flex: 1, gap: 4 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                      <Text style={{ color: "#fff", fontSize: 15, fontWeight: "700" }}>
                        {step.title}
                      </Text>
                      {index === STEPS.length - 1 && (
                        <CheckCircle size={15} color="#43E97B" />
                      )}
                    </View>
                    <Text style={{ color: "#8899aa", fontSize: 13, lineHeight: 19 }}>
                      {step.subtitle}
                    </Text>
                  </View>
                </View>
              ))}
            </View>

           
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/start")}
              activeOpacity={0.85}
              style={{
                backgroundColor: "#0b3d2e",
                borderRadius: 16,
                borderWidth: 1,
                borderColor: "#10b981",
                paddingVertical: 16,
                alignItems: "center",
                flexDirection: "row",
                justifyContent: "center",
                gap: 8,
                marginTop: 4,
                shadowColor: "#10b981",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.4,
                shadowRadius: 16,
                elevation: 10,
              }}>
              <Sparkles size={18} color="#fff" />
              <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                Start Free Assessment
              </Text>
              <ArrowRight size={18} color="#fff" />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}