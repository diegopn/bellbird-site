require "cgi"
require "liquid"
require "yaml"

# Jekyll supplies this filter when building the site.
module SiteFilters
  def relative_url(path)
    "#{@context["site"]["baseurl"]}#{path}"
  end
end
Liquid::Template.register_filter(SiteFilters)

site = YAML.load_file("_config.yml")
site["data"] = {
  "downloads" => YAML.load_file("_data/downloads.yml"),
  "download_ui" => YAML.load_file("_data/download_ui.yml")
}
application = site.fetch("application")
version = application.fetch("version")
release = "#{application.fetch("repository_url")}/releases/download/v#{version}/"
expected = [
  "Bellbird-#{version}-amd64.deb", "Bellbird-#{version}-arm64.deb",
  "bellbird-#{version}-1.fc44.x86_64.rpm", "bellbird-#{version}-1.fc44.aarch64.rpm",
  "Bellbird-#{version}-windows-x64-setup.exe", "Bellbird-#{version}-windows-arm64-setup.exe"
]
template = Liquid::Template.parse(File.read("_includes/downloads.html"), error_mode: :strict)

%w[pt-BR en es].each do |language|
  html = template.render!({ "site" => site, "page" => { "lang" => language } }, strict_filters: true)
  links = html.scan(/<a\b[^>]*\bhref="([^"]+)"/).flatten.map { |link| CGI.unescapeHTML(link) }
  files = links.grep(/^#{Regexp.escape(release)}/).map { |link| link.delete_prefix(release) }
  raise "#{language}: invalid release files" unless files.sort == expected.sort
  raise "#{language}: unexpected links" unless links.length == expected.length + 2
  raise "#{language}: missing card descriptions" unless html.scan('<article class="package-card">').length == 4 && html.scan("<br>").length == 4
  %w[snap microsoft].each do |store|
    raise "#{language}: missing #{store} link" unless links.include?(application.fetch(store))
  end
  raise "#{language}: template error" if html.include?("Liquid error") || html.include?("{{")
end

puts "Downloads checked in all three languages."
