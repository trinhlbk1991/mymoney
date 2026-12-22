# Checks the posts and the built site. Run after a build that includes
# future-dated posts:
#   bundle exec jekyll build --future && ruby tool/check.rb
# Fails when a post has no valid lang (it would be missing from the blog list
# and the feed) or an internal link or image points at nothing.
require "yaml"
require "date"
require "cgi"

site = ARGV[0] || "_site"
abort "#{site} has no index.html: build the site first" unless File.file?("#{site}/index.html")
errors = []

Dir["_posts/*.md"].sort.each do |post|
  front = YAML.safe_load(File.read(post).split(/^---\s*$/, 3)[1], permitted_classes: [Date, Time])
  errors << "#{post}: lang must be en or vi" unless %w[en vi].include?(front["lang"])
  errors << "#{post}: no permalink" unless front["permalink"]
end

Dir["#{site}/**/*.html"].sort.each do |page|
  File.read(page).scan(/(?:href|src)="(\/(?!\/)[^"]*)"/).flatten.uniq.each do |url|
    path = CGI.unescape(CGI.unescapeHTML(url)[/\A[^?#]*/])
    target = path.end_with?("/") ? "#{path}index.html" : path
    errors << "#{page}: broken link #{url}" unless File.file?(site + target)
  end
end

abort errors.join("\n") unless errors.empty?
puts "Posts and internal links OK"
