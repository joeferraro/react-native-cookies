Pod::Spec.new do |s|
  s.name             = "react-native-cookies"
  s.version          = "3.2.0"
  s.summary          = "Cookie manager for react native."
  s.requires_arc = true
  s.license      = 'MIT'
  s.homepage     = 'n/a'
  s.authors      = { "joeferraro" => "http://joe-ferraro.com" }
  s.source       = { :git => "https://github.com/joeferraro/react-native-cookies", :tag => 'v3.2.0'}
  s.source_files = 'ios/**/*.{h,m}'
  s.platform     = :ios, "7.0"
  s.dependency 'React/Core'
end
