<div class="mf-hero">
<div class="mf-wrap">
<a class="mf-eyebrow" href="#/core41?id=downloads"><b>NEW</b> MyFaces Core 4.1.4 is available &rarr;</a>
<h1>Jakarta Faces,<br>the <em>Apache</em> way</h1>
<p class="mf-lead">Apache MyFaces is the home of MyFaces Core, an implementation of the Jakarta Faces specification, and Apache Tobago, a component library for building business applications.</p>
<div class="mf-actions">
<a class="mf-btn mf-btn-primary" href="#/coregettingstarted">Get started <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
<a class="mf-btn mf-btn-ghost" href="#/core41?id=downloads"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg> Download 4.1.4</a>
</div>
<div class="mf-showcase" role="region" aria-label="Jakarta Faces example">
<div class="mf-showcase-grid">
<div class="mf-pane">
<div class="mf-pane-head"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>hello.xhtml<span class="mf-tag">Facelets</span></div>
<pre data-lang="html"><code class="language-markup">&lt;h:form&gt;
  &lt;h:inputText value="#{hello.name}"&gt;
    &lt;f:ajax event="input" render="greeting"/&gt;
  &lt;/h:inputText&gt;
  &lt;h:outputText id="greeting"
      value="Hello, #{hello.name}!"/&gt;
&lt;/h:form&gt;</code></pre>
</div>
<div class="mf-pane">
<div class="mf-pane-head"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM17 9h1.5a2.5 2.5 0 0 1 0 5H17M8 2v3M11.5 2v3"/></svg>HelloBean.java<span class="mf-tag">CDI</span></div>
<pre data-lang="java"><code class="language-java">@Named("hello")
@ViewScoped
public class HelloBean implements Serializable {
    private String name = "World";
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
}</code></pre>
</div>
</div>
<div class="mf-live">
<span class="mf-live-label">Live</span>
<input id="mf-live-name" type="text" value="World" aria-label="Name" autocomplete="off" spellcheck="false">
<output id="mf-live-out" for="mf-live-name">Hello, World!</output>
<span class="mf-hint">Type to see what the page renders</span>
</div>
</div>
</div>
</div>
<div class="mf-wrap">
<section class="mf-section" aria-labelledby="mf-projects">
<div class="mf-section-head">
<div>
<h2 id="mf-projects">Projects</h2>
<p>Two actively developed projects, both open source under the Apache License 2.0.</p>
</div>
</div>
<div class="mf-cards">
<div class="mf-card">
<div class="mf-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg></div>
<h3>MyFaces Core</h3>
<p>An implementation of the Jakarta Faces specification. Runs on any Servlet container such as Tomcat or Jetty, and as a Quarkus extension.</p>
<ul>
<li>Jakarta Faces 4.1 for Jakarta EE 11</li>
<li>Maintained lines for Faces 4.0, 3.0 and JSF 2.3</li>
<li>Faces 5.0 in development</li>
</ul>
<div class="mf-card-foot"><span class="mf-pill">4.1.4</span><a href="#/core41">Documentation &rarr;</a><a href="https://github.com/apache/myfaces">GitHub</a></div>
</div>
<div class="mf-card copper">
<div class="mf-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg></div>
<h3>Apache Tobago</h3>
<p>A component library for business applications, built without writing HTML, CSS or JavaScript by hand.</p>
<ul>
<li>Components abstracted from HTML and layout</li>
<li>Theming with fallbacks between themes</li>
<li>Layout manager arranges components for you</li>
</ul>
<div class="mf-card-foot"><span class="mf-pill">6.14.0</span><a href="#/tobago">Overview &rarr;</a><a href="https://tobago-demo.apache.org/">Demo</a></div>
</div>
</div>
</section>
<section class="mf-section" aria-labelledby="mf-install">
<div class="mf-section-head">
<div>
<h2 id="mf-install">Add MyFaces Core to your build</h2>
<p>Both artifacts are in Maven Central under the group <code>org.apache.myfaces.core</code>.</p>
</div>
<a href="#/coregettingstarted">Read the getting started guide &rarr;</a>
</div>
<div class="mf-install">
<div class="mf-tabs" role="tablist">
<button type="button" role="tab" id="mf-tab-maven" aria-controls="mf-panel-maven" aria-selected="true">Maven</button>
<button type="button" role="tab" id="mf-tab-gradle" aria-controls="mf-panel-gradle" aria-selected="false">Gradle</button>
</div>
<div role="tabpanel" id="mf-panel-maven" aria-labelledby="mf-tab-maven">
<pre data-lang="xml"><code class="language-markup">&lt;dependency&gt;
    &lt;groupId&gt;org.apache.myfaces.core&lt;/groupId&gt;
    &lt;artifactId&gt;myfaces-api&lt;/artifactId&gt;
    &lt;version&gt;4.1.4&lt;/version&gt;
&lt;/dependency&gt;
&lt;dependency&gt;
    &lt;groupId&gt;org.apache.myfaces.core&lt;/groupId&gt;
    &lt;artifactId&gt;myfaces-impl&lt;/artifactId&gt;
    &lt;version&gt;4.1.4&lt;/version&gt;
&lt;/dependency&gt;</code></pre>
</div>
<div role="tabpanel" id="mf-panel-gradle" aria-labelledby="mf-tab-gradle" hidden>
<pre data-lang="gradle"><code class="language-clike">implementation "org.apache.myfaces.core:myfaces-api:4.1.4"
implementation "org.apache.myfaces.core:myfaces-impl:4.1.4"</code></pre>
</div>
<div class="mf-install-foot">Requires Java 17, Servlet 6.1, EL 6.0 and CDI 4.1. Building for an older platform? Pick a version below.</div>
</div>
</section>
<section class="mf-section" aria-labelledby="mf-versions">
<div class="mf-section-head">
<div>
<h2 id="mf-versions">Choose a version</h2>
<p>Each MyFaces Core line implements one version of the specification.</p>
</div>
<a href="#/oldVersions">Older versions &rarr;</a>
</div>
<table class="mf-versions">
<thead><tr><th>Version</th><th>Specification</th><th>Platform</th><th>Java</th><th>Latest</th><th>Status</th></tr></thead>
<tbody>
<tr><td><a href="#/core50">5.0</a></td><td>Jakarta Faces 5.0</td><td>Jakarta EE 12</td><td>17+</td><td><code>5.0.0-SNAPSHOT</code></td><td><span class="mf-status dev">In development</span></td></tr>
<tr><td><a href="#/core41">4.1</a></td><td>Jakarta Faces 4.1</td><td>Jakarta EE 11</td><td>17+</td><td><code>4.1.4</code></td><td><span class="mf-status current">Current</span></td></tr>
<tr><td><a href="#/core40">4.0</a></td><td>Jakarta Faces 4.0</td><td>Jakarta EE 10</td><td>11+</td><td><code>4.0.4</code></td><td><span class="mf-status maint">Maintained</span></td></tr>
<tr><td><a href="#/core30">3.0</a></td><td>Jakarta Faces 3.0</td><td>Jakarta EE 9</td><td>8+</td><td><code>3.0.4</code></td><td><span class="mf-status maint">Maintained</span></td></tr>
<tr><td><a href="#/core23next">2.3-next</a></td><td>JSF 2.3 (<code>javax.*</code>)</td><td>Java EE 8</td><td>11+</td><td><code>2.3-next-M9</code></td><td><span class="mf-status maint">Maintained</span></td></tr>
<tr><td><a href="#/core23">2.3</a></td><td>JSF 2.3</td><td>Java EE 8</td><td>8+</td><td><code>2.3.12</code></td><td><span class="mf-status maint">Maintained</span></td></tr>
</tbody>
</table>
</section>
<section class="mf-section" aria-labelledby="mf-latest">
<div class="mf-section-head">
<div>
<h2 id="mf-latest">Latest news</h2>
<p>Releases of MyFaces Core and Apache Tobago.</p>
</div>
<a href="#/news">All news &rarr;</a>
</div>
<div class="mf-news" id="mf-news"><a href="#/news"><time>&nbsp;</time><strong>Loading news&hellip;</strong></a></div>
</section>
<section class="mf-section" aria-labelledby="mf-community">
<div class="mf-band">
<div>
<h2 id="mf-community">Join the community</h2>
<p>Everybody is welcome. Ask questions on the users list, report bugs in Jira, or send a pull request on GitHub.</p>
</div>
<div class="mf-links">
<a href="#/community?id=mailing-lists"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Mailing lists<span>users@, dev@</span></a>
<a href="https://issues.apache.org/jira/projects/MYFACES/issues/"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>Issue tracker<span>Jira</span></a>
<a href="https://github.com/apache/myfaces"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 8.5v7M18 10.5c0 4-6 3-11 6"/></svg>Source code<span>GitHub</span></a>
</div>
</div>
</section>
<section class="mf-section" aria-labelledby="mf-inactive">
<div class="mf-section-head">
<div>
<h2 id="mf-inactive">Inactive projects</h2>
<p>These projects are in maintenance mode and no longer actively developed.</p>
</div>
</div>
<div class="mf-inactive">
<a href="#/commons">MyFaces Commons</a>
<a href="#/tomahawk">MyFaces Tomahawk</a>
<a href="#/trinidad">MyFaces Trinidad</a>
<a href="#/orchestra">MyFaces Orchestra</a>
<a href="#/extvalidator">Extensions Validator</a>
<a href="#/extcdi">Extensions CDI</a>
<a href="#/extscripting">Extensions Scripting</a>
<a href="#/portletbridge">Portlet Bridge</a>
</div>
</section>
</div>
