export default function ChampionsOfEarthNav() {
  return (
    <div className="bg-white flex flex-col">
      <div className="bg-gray-900">
        <div className="container mx-auto flex h-10 text-white">
          <div>
            <ul>
              <li>
                <a href="https://www.facebook.com/unep" target="_blank">
                  <i className="fa fa-facebook-official fa-lg"></i>
                </a>
              </li>
              <li>
                <a href="https://twitter.com/UNEP" target="_blank">
                  <i className="fa fa-twitter fa-lg"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/unep/"
                  target="_blank"
                >
                  <i className="fa fa-linkedin fa-lg"></i>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/unep/" target="_blank">
                  <i className="fa fa-instagram fa-lg"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/unenvironmentprogramme"
                  target="_blank"
                >
                  <i className="fa fa-youtube fa-lg"></i>
                </a>
              </li>
              <li>
                <a
                  href="https://www.weibo.com/unepandyou?is_hot=1"
                  target="_blank"
                >
                  <i className="fa fa-weibo" aria-hidden="true"></i>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <ul>
              <li>
                <a href="https://www.unep.org">UN Environment Programme</a>
              </li>
              <li>
                <a href="/youngchampions/">Young Champions</a>
              </li>
            </ul>
          </div>
          <div>
            <div>
              <button>
                languages{" "}
                <i className="fa fa-angle-down" aria-hidden="true"></i>
              </button>
              <div>
                <ul>
                  <li>
                    <a href="/championsofearth">English</a>
                  </li>
                  <li>
                    <a href="/championsofearth/ar">العربية</a>
                  </li>
                  <li>
                    <a href="/championsofearth/zh-hans">简体中文</a>
                  </li>
                  <li>
                    <a href="/championsofearth/fr/node?%2F=">Français</a>
                  </li>
                  <li>
                    <a
                      href="/championsofearth/pt-br/node?%2F="
                      className="language-link"
                      data-drupal-link-query='{"\/":""}'
                      data-drupal-link-system-path="node"
                    >
                      Portuguese
                    </a>
                  </li>
                  <li
                    data-drupal-link-query='{"\/":""}'
                    data-drupal-link-system-path="node"
                  >
                    <a
                      href="/championsofearth/ru/node?%2F="
                      className="language-link"
                      data-drupal-link-query='{"\/":""}'
                      data-drupal-link-system-path="node"
                    >
                      Русский
                    </a>
                  </li>
                  <li
                    data-drupal-link-query='{"\/":""}'
                    data-drupal-link-system-path="node"
                  >
                    <a
                      href="/championsofearth/es/node?%2F="
                      className="language-link"
                      data-drupal-link-query='{"\/":""}'
                      data-drupal-link-system-path="node"
                    >
                      Español
                    </a>
                  </li>
                  <li
                    data-drupal-link-query='{"\/":""}'
                    data-drupal-link-system-path="node"
                  >
                    <a
                      href="/championsofearth/sw/node?%2F="
                      className="language-link"
                      data-drupal-link-query='{"\/":""}'
                      data-drupal-link-system-path="node"
                    >
                      Swahili
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <div className="primaryNav_content">
          <div className="branding">
            <a href="/championsofearth/">
              <img
                src="/championsofearth/themes/custom/coe/img/coe_logo_en.svg"
                alt=""
                className="yc_logo"
              />
            </a>
          </div>
          <div className="mainNav">
            <ul className="vertical menu" data-accordion-menu="">
              <li>
                <a
                  href="/championsofearth/about-award"
                  data-drupal-link-system-path="node/1"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/championsofearth/laureates/2022"
                  data-drupal-link-system-path="node/1897"
                >
                  Laureates
                </a>
              </li>
              <li>
                <a
                  href="/championsofearth/news-and-stories"
                  data-drupal-link-system-path="news-and-stories"
                >
                  News &amp; Stories
                </a>
              </li>
              <li>
                <a
                  href="/championsofearth/videos"
                  data-drupal-link-system-path="node/1805"
                >
                  Videos
                </a>
              </li>
              <li>
                <a
                  href="/championsofearth/how-we-find-our-champions"
                  data-drupal-link-system-path="node/3"
                >
                  Nominate
                </a>
              </li>
            </ul>
            <div className="inline-search">
              <span>
                <div>
                  <div
                    className="search-block-form contextual-region"
                    data-drupal-selector="search-block-form"
                    id="block-coe-search"
                    role="search"
                  >
                    <form
                      action="/championsofearth/search/node"
                      method="get"
                      id="search-block-form"
                      accept-charset="UTF-8"
                      data-once="form-updated"
                      data-drupal-form-fields="edit-keys"
                    >
                      <div className="js-form-item form-item js-form-type-search form-item-keys js-form-item-keys form-no-label">
                        <label htmlFor="edit-keys" className="visually-hidden">
                          Search
                        </label>
                        <input
                          title="Enter the terms you wish to search for."
                          placeholder="Search..."
                          data-drupal-selector="edit-keys"
                          type="search"
                          id="edit-keys"
                          name="keys"
                          value=""
                          size={15}
                          maxLength={128}
                          className="form-search"
                        />
                      </div>
                      <input
                        data-drupal-selector="edit-submit"
                        type="submit"
                        id="edit-submit"
                        value="Search"
                        className="button js-form-submit form-submit"
                      />
                    </form>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="yc_header_mobile">
                <div className="utilityNav">
                    <div className="utilityNav_content">
                        <div className="navSocial">
                            <ul>
                                <li><a href="https://www.facebook.com/unep" target="_blank"><i className="fa fa-facebook-official fa-lg"></i></a></li>
                                <li><a href="https://twitter.com/UNEP" target="_blank"><i className="fa fa-twitter fa-lg"></i></a></li>
                                <li><a href="https://www.linkedin.com/company/unep/" target="_blank"><i className="fa fa-linkedin fa-lg"></i></a></li>
                                <li><a href="https://www.instagram.com/unep/" target="_blank"><i className="fa fa-instagram fa-lg"></i></a></li>
                                <li><a href="https://www.youtube.com/unenvironmentprogramme" target="_blank"><i className="fa fa-youtube fa-lg"></i></a></li>
                                <li><a href="https://www.weibo.com/unepandyou?is_hot=1" target="_blank"><i className="fa fa-weibo" aria-hidden="true"></i></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="primaryNav">
                    <div className="primaryNav_content">
                        <div className="mainNav">
                            <ul>
                                <li className="search-btn"><i className="fa fa-search" aria-hidden="true"></i></li>
                                <li className="menu-btn"><i className="fa fa-bars" aria-hidden="true"></i></li>
                                <li className="close-btn hidden"><i className="fa fa-times" aria-hidden="true"></i></li>
                            </ul>
                        </div>
                        <div className="branding"><a href="/championsofearth/">
                            <img src="/championsofearth/themes/custom/coe/img/coe_logo_en.svg" alt="" className="yc_logo"/>
                                </a></div>
                    </div>
                </div>
                <div className="mobile_menu">
                    <div className="mobile_menu_content">
                        <div className="mobileNav">
                            <ul className="vertical menu" data-accordion-menu="">
                                <li>
                                    <a href="/championsofearth/about-award" data-drupal-link-system-path="node/1">About</a>
                                </li>
                                <li>
                                    <a href="/championsofearth/laureates/2022" data-drupal-link-system-path="node/1897">Laureates</a>
                                </li>
                                <li>
                                    <a href="/championsofearth/news-and-stories" data-drupal-link-system-path="news-and-stories">News &amp; Stories</a>
                                </li>
                                <li>
                                    <a href="/championsofearth/videos" data-drupal-link-system-path="node/1805">Videos</a>
                                </li>
                                <li>
                                    <a href="/championsofearth/how-we-find-our-champions" data-drupal-link-system-path="node/3">Nominate</a>
                                </li>
                            </ul>
                            <div className="mobile_languages"><ul className="language-switcher-language-url"><li hreflang="en" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/node?%2F=" className="language-link" hreflang="en" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">English</a></li><li hreflang="ar" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/ar/node?%2F=" className="language-link" hreflang="ar" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">العربية</a></li><li hreflang="zh-hans" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/zh-hans/node?%2F=" className="language-link" hreflang="zh-hans" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">简体中文</a></li><li hreflang="fr" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/fr/node?%2F=" className="language-link" hreflang="fr" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">Français</a></li><li hreflang="pt-br" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/pt-br/node?%2F=" className="language-link" hreflang="pt-br" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">Portuguese</a></li><li hreflang="ru" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/ru/node?%2F=" className="language-link" hreflang="ru" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">Русский</a></li><li hreflang="es" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/es/node?%2F=" className="language-link" hreflang="es" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">Español</a></li><li hreflang="sw" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node"><a href="/championsofearth/sw/node?%2F=" className="language-link" hreflang="sw" data-drupal-link-query="{&quot;\/&quot;:&quot;&quot;}" data-drupal-link-system-path="node">Swahili</a></li></ul></div>
                        </div>
                        <div className="globalNav">
                            <ul>
                                <li><a href="/">
                                    <img src="/championsofearth/themes/custom/coe/img/UNEP_Logo.png" alt=""/></a></li>
                                <li><a href="/championsofearth/">
                                    <img src="/championsofearth/themes/custom/coe/img/coe_logo_en.svg" alt=""/></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="mobile_search">
                    <div className="mobile_search_content">
                        <a href="#" className="search-close"><i className="fa fa-times" aria-hidden="true"></i></a>
                        <div>
                            <div className="search-block-form contextual-region" data-drupal-selector="search-block-form" id="block-coe-search" role="search">
                                <div data-contextual-id="block:block=coe_search:langcode=en" data-contextual-token="wOBn-eTzPaSfkQhuYtUJ93iTs04-3VnuWxc3LemA6zE" data-once="contextual-render" className="contextual"><button className="trigger visually-hidden focusable" type="button" aria-pressed="false">Open  configuration options</button><ul className="contextual-links" hidden=""><li><a href="/championsofearth/admin/structure/block/manage/coe_search?destination=/championsofearth/node">Configure block</a></li><li><a href="/championsofearth/admin/structure/block/manage/coe_search/delete?destination=/championsofearth/node">Remove block</a></li><li><a href="/championsofearth/admin/structure/block/manage/coe_search/translate?destination=/championsofearth/node">Translate block</a></li></ul></div>
                                <form action="/championsofearth/search/node" method="get" id="search-block-form" accept-charset="UTF-8" data-once="form-updated" data-drupal-form-fields="edit-keys">
                                    <div className="js-form-item form-item js-form-type-search form-item-keys js-form-item-keys form-no-label">
                                        <label htmlFor="edit-keys" className="visually-hidden">Search</label>
                                        <input title="Enter the terms you wish to search for." placeholder="Search..." data-drupal-selector="edit-keys" type="search" id="edit-keys"  className="form-search"/>
                                    </div>
                                    <input data-drupal-selector="edit-submit" type="submit" id="edit-submit" value="Search" className="button js-form-submit form-submit"/>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}
    </div>
  );
}
