# Apache MyFaces Core Release Checklist

Checklist of tasks to perform for each release. For general information about Apache releases you may also consult [Publishing Maven Artifacts](http://www.apache.org/dev/publishing-maven-artifacts.html).

## Setup

> :warning: **Make sure you have the right ssh public key set in id.apache.org page before performing the release steps.**

Before performing the release you need to configure your environment if you haven't done it before.
* Go to: Publishing Maven Artifacts
* Go to the section SETUP YOUR DEVELOPMENT ENVIRONMENT and generate the pgp key signature. Don't forget to distribute the public key step. [Generate PGP signature](https://blog.sonatype.com/2010/01/how-to-generate-pgp-signatures-with-maven/#.Vm9Km8q22-q).

**NOTE**: For convenience, if you have multiple GPG keys, you can update your settings.xml to include a profile containing the gpg.executable, gpg.keyname, and gpg.passphrase properties. This profile can also be specified as an active profile. By including the GPG keyname, Maven will use that specific key when signing the release JARs.

**NOTE**: You can ignore sections GETTING YOUR PROJECT SETUP IN THE NEXUS REPOSITORY and MAVEN SPECIFIC PREPARATIONS AND PROCEDURES but reading the whole document will help you understand the release process. Also, we don't need to setup the project in nexus repository by creating a JIRA issue.

Some useful links/resources:
* [Apache Maven](http://central.sonatype.org/pages/apache-maven.html)
* [Guide Central Repository Upload](https://maven.apache.org/guides/mini/guide-central-repository-upload.html)
* [How to Publish a Java Library to Maven Central](https://youtube.com/watch?v=bxP9IuJbcDQ)

## 1. Prepare 

#### 1.1 Run

Once the environment is configured, you need to checkout the MyFaces development branch on [GitHub](https://github.com/apache/myfaces) and run the following commands to prepare the MyFaces Core release:

```
mvn clean install
mvn install -Pgenerate-assembly -Papache-release -Dgpg.passphrase=yourphrase
# With dryRun=true nothing is checked in or tagged in the scm repository, and the checkout is not modified. 
# Useful to check modifications to poms and scm operations.
mvn release:prepare -DprepareRelease=true -DdryRun=true
# Run this command again to prepare the release 
# and commit to https://github.com/apache/myfaces/tags repository.
mvn release:prepare -DprepareRelease=true -Dresume=false 
```

**NOTE**: Preparing the release will create the new tag in Git, automatically checking in on your behalf.

**NOTE**: If you're located in Europe then release:prepare may fail with 'Unable to tag SCM' and 'svn: No such revision X'. Wait 10 seconds and run mvn release:prepare again.

**NOTE**: If you see a message like "You don't have a SNAPSHOT project in the reactor projects list" it means that the workspace directory is not cleaned and Maven uses the old temporary files which contain some weird versions instead of the current SNAPSHOTs. You will have to do a mvn release:clean or start the process again from the beginning.

**NOTE**: If you have an issue like the one below when running the command "mvn release:prepare -DprepareRelease=true" that's because the local directory .m2/repository/org/apache/myfaces/core does not have the assembly files for the version to be released.

**NOTE**: The command `export GPG_TTY=$(tty)` may be needed if `gpg: signing failed: Inappropriate ioctl for device` is encountered. 

**NOTE**: The error below will most likely occur the first time the commands above are run.

```
[INFO] [ERROR] Failed to execute goal org.codehaus.mojo:dependency-maven-plugin:1.0:copy (copy-javadoc) on 
project myfaces-core-assembly: Unable to find artifact. Could not find artifact 
org.apache.myfaces.core:myfaces-api:jar:javadoc:x.x.x in tomcat (http://tomcat.apache.org/dev/dist/m2-repository)
                    
```

To fix the issue, run the following command again to generate the assembly files for the version to be released

```
mvn install -Pgenerate-assembly -Papache-release -Dgpg.passphrase=yourphrase
```


Finally, execute the release prepare command again: "mvn release:prepare -DprepareRelease=true -Dresume=false" 

#### 1.2 Verify

Verify that the new tag myfaces-core-module-x.x.x was created: [MyFaces Core Tags](https://github.com/apache/myfaces/tags)

You should be able to checkout myfaces-core-module-x.x.x and run: mvn install


#### 1.3 Stage 

Stage the release for a vote

```
# Finally perform the release so artifacts are uploaded to nexus repository.
mvn release:perform -DperformRelease=true
```

**NOTE**: This command is run from the local MyFaces 2.3.x development branch.

**NOTE**: You should be able to verify that the release is now available in the Nexus Repository. For more information check step 4.1 of this checklist.


Some useful links/resources:
* [Maven Prepare Release](http://maven.apache.org/maven-release/maven-release-plugin/examples/prepare-release.html)
* [Guide Releasing](https://maven.apache.org/guides/mini/guide-releasing.html)


## 2. JIRA Release Management

* Create the new version
* Find resolved issues and close them
* Move unresolved issues to the new version
* Don't forget to change to "released" the version you are trying to release in the JIRA dashboard!

Go to the following link to perform these steps under the MyFaces Core Project: [JIRA Dashboard](https://issues.apache.org/jira/secure/Dashboard.jspa)

## 3. Technology Compatibility Kit (TCK)

Run the TCK if available


## 4. Generate assembly

Assemblies are generated automatically by maven on release:perform step and should be available in the nexus maven repository to do the final deploy.

#### 4.1 Verify
Login to nexus repository using the id.apache.org account: [Nexus Repository](https://repository.apache.org/)
Go to "Build Promotion" / "Staging Repositories" and look for orgapachemyfaces-xxxx repository. Click "close" so the artifacts can be downloaded.

**NOTE**: If the artifacts have some bug when testing them you can click "drop"; if the artifacts are approved, follow step 7.1 of this checklist, so you can release them.

More information here: Locate and examine your staging repository

Example link: https://repository.apache.org/content/repositories/orgapachemyfaces-1130/org/apache/myfaces/core/myfaces-core-assembly/2.3.0/

**NOTE**: Providing MD5 or SHA1 checksum files is now discouraged for new releases, but still allowed for past releases.

#### 4.2 Generate manually (Skip as people.apache.org is shut down)

Otherwise you can generate them manually. Try to do it automatically javadoc and other stuff SUCCESS. It generates myfaces-core-2.3.0-bin.tar.gz and zip

```
mvn install -Pgenerate-assembly
cd assembly
mvn package
```

Create myfaces-core-2.3.0-src.tar.gz and zip manually and create .asc .sha1 for bin and src

```
openssl sha1 myfaces-core-2.3.0-src.tar.gz > myfaces-core-2.3.0-src.tar.gz.sha1
openssl sha1 myfaces-core-2.3.0-src.zip > myfaces-core-2.3.0-src.zip.sha1
gpg --armor --output myfaces-core-2.3.0-src.tar.gz.asc --detach-sig myfaces-core-2.3.0-src.tar.gz
gpg --armor --output myfaces-core-2.3.0-src.zip.asc --detach-sig myfaces-core-2.3.0-src.zip

openssl sha1 myfaces-core-2.3.0-bin.tar.gz > myfaces-core-2.3.0-bin.tar.gz.sha1
openssl sha1 myfaces-core-2.3.0-bin.zip > myfaces-core-2.3.0-bin.zip.sha1
gpg --armor --output myfaces-core-2.3.0-bin.tar.gz.asc --detach-sig myfaces-core-2.3.0-bin.tar.gz
gpg --armor --output myfaces-core-2.3.0-bin.zip.asc --detach-sig myfaces-core-2.3.0-bin.zip
```

Copy to ftp private account on people.apache.org /  home.apache.org  (Note: [Shut down as of Sept, 2024](https://infra.apache.org/blog/end_of_home.html))

```
scp -p -r myfaces-core-2.3.0-bin* embreijo@people.apache.org:/home/embreijo/public_html/myfaces230binsrc/binaries
scp -p -r myfaces-core-2.3.0-src* embreijo@people.apache.org:/home/embreijo/public_html/myfaces230binsrc/sources
```

## 5. Check binary incompatibilities success

> :warning: **This step can be skipped on 2.3-next as the API JAR now contains `org.apache.myfaces` packages.**

In the past Clirr was used but it doesn't work anymore. We use a similar tool called japicmp now:  
GitHub: https://github.com/siom79/japicmp  
Website: https://siom79.github.io/japicmp/  

Comparison should be done between MyFaces 2.3 API and Mojarra 2.3 API jars, that is, myfaces-api-2.3.x.jar and javax.faces-api-2.3.jar.

* Download the jar-with-dependencies.jar archive and follow instructions to compare the two versions.
* Download the Mojarra API via https://mvnrepository.com/artifact/javax.faces/javax.faces-api/2.3
* Run it: java -jar japicmp-0.11.0-jar-with-dependencies.jar -n myfaces-api-2.3.x.jar -o javax.faces-api-2.3.jar --ignore-missing-classes --html-file <dir_name>/results.html

For example: 
    java -jar japicmp-0.23.1-jar-with-dependencies.jar -n myfaces-api-2.3.x.jar -o javax.faces-api-2.3.jar --ignore-missing-classes --html-file ./results.html

## 6. Start vote

Send a mail to

```
dev@myfaces.apache.org
```


```
Subject: [VOTE] release of MyFaces Core {VERSION}

Hello,

I'm pleased to announce that the Apache MyFaces Core {VERSION} release is ready for review and voting.

This vote encompasses the following:

Maven artifact group "org.apache.myfaces.core" v{VERSION} [1]
The release artifacts (binary and source packages) have been deployed to the Nexus repository [1], and the release notes are available at [4].

Additionally, the japicmp tool analysis confirms there are no binary incompatibilities with myfaces-api.

I invite you to review the {VERSION} artifacts [3] and cast your vote.

Voting Guidelines:
This is a "majority approval" vote requiring a minimum of three +1 votes [2].

------------------------------------------------
[ ] +1 - I have reviewed the artifacts and approve this release 
[ ] +0 - No opinion 
[ ] -1 - I have identified fatal flaws that should prevent this release (please provide details)
------------------------------------------------

Thank you for your time and consideration.

Best regards,
The MyFaces Team

References:
[1] https://repository.apache.org/content/repositories/{REPO_ID}/org/apache/myfaces/core/
[2] http://www.apache.org/foundation/voting.html#ReleaseVotes
[3] https://repository.apache.org/content/repositories/{REPO_ID}/org/apache/myfaces/core/myfaces-core-assembly/
[4] https://issues.apache.org/jira/secure/ReleaseNote.jspa?projectId=10600&version={JIRA_VERSION_ID}
```

Placeholders to replace:

* {VERSION} - The release version (e.g., 2.3.0)
* {REPO_ID} - The Nexus repository ID (e.g., orgapachemyfaces-1130)
* {JIRA_VERSION_ID} - The JIRA version ID (e.g., 12339569)

**NOTE**: To generate the ReleaseNote you need to go to the JIRA dashboard. Then go to MyFaces Core project. Finally go to the version to be released (example 2.3.0) and click "Release Notes" button.


## 7. Vote closed, starting distribution

#### 7.1 Close repository

Now that the voting is closed, go to the [Nexus Repository](https://repository.apache.org/) and find the myfaces 2.3.0 repo (example: orgapachemyfaces-1130) and click the release button (the automatically drop after release checkbox is checked by default, leave it checked). More information here: [Close and drop or release your staging repository](http://central.sonatype.org/pages/releasing-the-deployment.html#close-and-drop-or-release-your-staging-repository)

Some useful links/resources:
* Link with information about where we need to upload the assembly files: [Where do releases go](http://www.apache.org/legal/release-policy.html#where-do-releases-go)
* How to upload a release: [Upload CI](http://www.apache.org/legal/release-policy.html#upload-ci)

#### 7.2 Upload artifacts to distribution

##### 7.2.1 Use the script
You can use the MyFaces Release Artifacts script to download the assembly files from [Released MyFaces Core Assembly](https://repository.apache.org/content/repositories/releases/org/apache/myfaces/core/myfaces-core-assembly/) and upload them to SVN dist repo: [MyFaces Distribution Repository](https://dist.apache.org/repos/dist/release/myfaces)

To execute the script run: "./release-artifacts.sh <version> <svn_username>" <br/>
Example: ./release-artifacts.sh 2.3.0 yourusername  
  

**NOTE**: Depending on the operating system, you might need to change the following line in the script to use "f" instead of "file" if you get this issue: "find: Arguments to -type should contain only one letter" 
```
# Note that "f" is being used instead of "file"
for file in $(find . -type f -name "${PATTERN}" -exec basename \{\} \; ) ; do
```


##### 7.2.2 Upload it manually 
Otherwise, use an SVN client and add the release artifacts to the SVN dist repo: [MyFaces Distribution Repository](https://dist.apache.org/repos/dist/release/myfaces)
* myfaces-core-assembly-${VERSION}-bin.* should go under the binaries directory
* myfaces-core-assembly-${VERSION}-src.* should go under the source directory

**NOTE**: Providing MD5 or SHA1 checksum files is now discouraged for new releases, but still allowed for past releases. From now on, use the SHA512 checksum files generated by the MyFaces Release Artifacts script.


Files can also be found in the following link once they are added to the SVN repo: [MyFaces Distribution Server](https://downloads.apache.org/myfaces/)  

Remove the previous release from both binaries and source directories of the svn dist repo after adding the new release: [MyFaces Distribution Repository](https://dist.apache.org/repos/dist/release/myfaces)
* Command: svn delete URL... -m "commit message"
* Example: svn delete https://dist.apache.org/repos/dist/release/myfaces/source/myfaces-core-assembly-2.3.0-src.tar.gz -m "delete 2.3.0 source"
* Note that you need to delete the previous release files one by one from both binaries and source directories.

#### 7.3 Add release to Reporter
Add the release version and date to the Apache Committee Report Helper: [Add Release](https://reporter.apache.org/addrelease.html?myfaces)

**NOTE**: If the version is not released in JIRA yet (see step 2), change it to "released" in the JIRA dashboard!

## 8. Update Homepage

* Checkout the homepage via [GitBox](https://gitbox.apache.org/repos/asf?p=myfaces-homepage.git)
* Update coreX.md: Update the links in the Download section and the version in the Dependency section
* Update news.md: Add a new entry for the release
* The Apache Bot will synchronize it after some minutes - Verify the website is updated!

## 9. Announce

Send announcement mail
```
To: announce@apache.org, announce@myfaces.apache.org  
Cc: dev@myfaces.apache.org, users@myfaces.apache.org   
```

```
Subject: [ANNOUNCE] Apache MyFaces Core {VERSION} Released

The Apache MyFaces team is pleased to announce the release of MyFaces Core {VERSION}.

{SPEC_DESCRIPTION}

Availability: 
MyFaces Core {VERSION} is available in both binary and source distributions:

Download: 
https://myfaces.apache.org/#/core{VERSION_SHORT}

Maven Central: 
Group ID "org.apache.myfaces.core"

Release Notes: 
https://issues.apache.org/jira/secure/ReleaseNote.jspa?projectId=10600&version={JIRA_VERSION_ID}

Best regards,
Apache MyFaces Team
```    

Placeholders to replace:

* {VERSION} - The release version (e.g., 2.3.0, 3.0.0, 4.0.0)
* {VERSION_SHORT} - The major and minor version without the dot, matching the coreX.md page of the homepage (e.g., 41 for 4.1.x)
* {SPEC_DESCRIPTION} - Use one of the following based on version:
For JSF 2.3 and lower: "MyFaces Core is a JavaServer™ Faces {JSF_VERSION} implementation as specified by JSR-{JSR_NUMBER}. JavaServer Faces (JSF) is a Java specification for building component-based user interfaces for web applications."
For Jakarta Faces 3.0 and higher: "MyFaces Core is a Jakarta™ Faces {FACES_VERSION} implementation as specified by the Jakarta Faces specification. Jakarta Faces is a Jakarta EE specification for building component-based user interfaces for web applications."
* {JSF_VERSION} - The JSF specification version (e.g., 2.3) - Only for JSF 2.3 and lower
* {JSR_NUMBER} - The JSR specification number (e.g., JSF 2.2: JSR-344, JSF 2.3: JSR-372) - Only for JSF 2.3 and lower
* {FACES_VERSION} - The Jakarta Faces version (e.g., 3.0, 4.0) - Only for Jakarta Faces 3.0 and higher
* {JIRA_VERSION_ID} - The JIRA version ID (e.g., 12356000)

**NOTE**: If you use your personal email to send the announcement to announce@apache.org and announce@myfaces.apache.org it will bounce back and it will not be delivered. To get around this, please login into the apache webclient Announce @ Apache and Announce @ MyFaces Apache. You need to use your apache id credentials and from each list, start a new discussion in the top right corner.
