# mohit3011.github.io

Personal website of Mohit Chandra. GitHub Pages builds it with Jekyll whenever `master` changes.

## Updating the content

| To change | Edit |
| --- | --- |
| Name, intro, bio, links, research threads | `_data/profile.yml` |
| News | `_data/news.yml` |
| Publications | `_data/publications.yml` |
| Awards | `_data/awards.yml` |
| Experience | `_data/experience.yml` |
| A paper's abstract page | `_publications/` |
| CV | replace `files/Mohit_CV.pdf`, keeping its name |

Colors and type are set at the top of `css/site.css`. The moving background and other motion are in `js/site.js`.

## Preview on your computer

    bundle install
    bundle exec jekyll serve

The site started from the AcademicPages template; its license is in `LICENSE`.
